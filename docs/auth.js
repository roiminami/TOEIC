// auth.js - 南式TOEIC鬼特訓 クラウド同期コア（tombstone / LWW マージ対応版）

// ⚠️ Supabase 项目地址和 Anon 公钥（RLS を user_progress テーブルで必ず有効化してください）
const SUPABASE_URL = 'https://kejeprpbzznttoqsujkk.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlamVwcnBienpudHRvcXN1amtrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4MzU4MTMsImV4cCI6MjA5OTQxMTgxM30.J7ZUE5qBwdZCVPOraaEl4dfDLEwcxGDLocHfUtTJI0A';

let supabaseClient = null;

try {
    if (typeof supabase !== 'undefined') {
        supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        console.log('Supabase クライアントを初期化しました');
    } else {
        console.error('Supabase CDN スクリプトが読み込まれていません。HTML を確認してください');
    }
} catch (e) {
    console.error('Supabase の初期化に失敗しました:', e);
}

let currentUser = null;
let isSyncingFromServer = false;
let hasInitialSynced = false;
// 初回ダウンロード（マージ）完了済みユーザー。未完了のまま全量アップロードすると
// クラウド側だけにあるデータを上書き消去してしまうため、アップロードの前提条件にする
let syncedUserId = null;
let downloadInFlightUserId = null;
let lastDownloadAttemptAt = 0;
let isLoggingOut = false;
let currentAuthMode = 'register';
let isAuthSubmitting = false;

let uploadTimer = null;
let isUploading = false;
let uploadPendingAfterCurrent = false;

const WORDBOOK_KEY = 'toeic_my_wordbook_v1';
const TOMBSTONE_KEY = 'toeic_tombstones_v1';
const DEFAULT_SUBMIT_BTN_CLASS =
    'w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold hover:bg-amber-600 transition text-xs cursor-pointer shadow-sm';

// --- 共通ヘルパー（app-common.js 未読み込み時にも単独動作するようフォールバック） ---
function escapeAuthHtml(value) {
    if (window.MinamiCommon && typeof window.MinamiCommon.escapeHtml === 'function') {
        return window.MinamiCommon.escapeHtml(value);
    }
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

function toTsMs(value) {
    if (window.MinamiCommon && typeof window.MinamiCommon.toTimestampMs === 'function') {
        return window.MinamiCommon.toTimestampMs(value);
    }
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const str = String(value ?? '').trim();
    if (!str) return 0;
    if (/^\d+$/.test(str)) {
        const n = Number(str);
        return Number.isFinite(n) ? n : 0;
    }
    const parsed = Date.parse(str);
    return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeWbKey(word) {
    if (window.MinamiCommon && typeof window.MinamiCommon.normalizeWordKey === 'function') {
        return window.MinamiCommon.normalizeWordKey(word);
    }
    return String(word ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function normalizeWbEntry(raw, index = 0) {
    if (window.MinamiCommon && typeof window.MinamiCommon.normalizeWordbookEntry === 'function') {
        return window.MinamiCommon.normalizeWordbookEntry(raw, index);
    }
    if (!raw || typeof raw !== 'object') return null;
    const word = String(raw.word ?? raw.term ?? raw.headword ?? raw.answer ?? '').trim().replace(/\s+/g, ' ');
    if (!word) return null;

    const nowIso = new Date().toISOString();
    // app-common.js 側と同様、旧・新スキーマの成績は max マージ（併記保存でも二重計上にならない）
    const oldCorrect = Math.max(0, parseInt(raw.correctCount || 0, 10) || 0);
    const oldWrong = Math.max(0, parseInt(raw.wrongCount || 0, 10) || 0);
    const newCorrect = Math.max(0, parseInt(raw.drillCorrect || 0, 10) || 0);
    const newAttempts = Math.max(0, parseInt(raw.drillAttempts || 0, 10) || 0);
    const drillCorrect = Math.max(newCorrect, oldCorrect);
    const drillAttempts = Math.max(drillCorrect, newAttempts, oldCorrect + oldWrong);

    const createdMs = toTsMs(raw.createdAt);
    const updatedMs = toTsMs(raw.updatedAt ?? raw.createdAt);
    const createdAt = createdMs > 0 ? new Date(createdMs).toISOString() : nowIso;
    const updatedAt = updatedMs > 0 ? new Date(updatedMs).toISOString() : createdAt;

    const entry = {
        ...raw,
        id: String(raw.id || `wb_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 7)}`),
        word,
        meaning: String(raw.meaning ?? raw.ja ?? raw.translation ?? raw.definition ?? '').trim(),
        pos: String(raw.pos ?? raw.partOfSpeech ?? '').trim(),
        example: String(raw.example ?? raw.sentence ?? raw.stem ?? '').trim(),
        note: String(raw.note ?? raw.memo ?? raw.explanation ?? '').trim(),
        unit: String(raw.unit ?? '').trim(),
        book: String(raw.book ?? '').trim(),
        mastered: Boolean(raw.mastered),
        drillCorrect,
        drillAttempts,
        createdAt,
        updatedAt
    };
    delete entry.correctCount;
    delete entry.wrongCount;
    return entry;
}

function safeJsonParse(raw, fallback) {
    try {
        const parsed = JSON.parse(raw);
        return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch {
        return fallback;
    }
}

function isPlainObject(val) {
    return val !== null && typeof val === 'object' && !Array.isArray(val);
}

// ============================================================================
// tombstone（削除・復活マーカー）と同期状態
// ----------------------------------------------------------------------------
// キー: toeic_tombstones_v1
// 値:   { "<scope>:<id>": { "d": 削除ms, "r": 復活ms } }  有効な削除は d > r
// scope:
//   wb:<正規化単語>        単語帳（toeic_my_wordbook_v1）
//   dict:<単語>            toeic_dict_notebook
//   fav:<unit>:<qid>       お気に入り／誤答ブックマーク
//   ans:<unit>:<qid>       回答履歴の削除／リセット
// 削除した側は「対象データの削除」と recordTombstone の両方を行うこと。
// 再登録・再回答など復活させる側は clearTombstone を呼ぶこと（r が残るため
// 他端末の古い d に勝ち、削除が蒸し返されない）。エントリ自体は消さない。
// ============================================================================

let lastSyncedAt = null;
let syncHasError = false;
let syncDirty = false;
let isDownloading = false;
let lastEmittedSyncState = null;
let lastEmittedSyncedAt = null;

function sanitizeTombstoneEntry(raw) {
    if (!isPlainObject(raw)) return null;
    const d = Math.max(0, toTsMs(raw.d));
    const r = Math.max(0, toTsMs(raw.r));
    if (d === 0 && r === 0) return null;
    return { d, r };
}

function sanitizeTombstones(raw) {
    const out = {};
    if (!isPlainObject(raw)) return out;
    Object.keys(raw).forEach((key) => {
        const entry = sanitizeTombstoneEntry(raw[key]);
        if (entry) out[key] = entry;
    });
    return out;
}

// tombstone 同士のマージ: キーごとに d / r それぞれ max（削除も復活も後勝ち）
function mergeTombstoneObjects(a, b) {
    const merged = sanitizeTombstones(a);
    const other = sanitizeTombstones(b);
    Object.keys(other).forEach((key) => {
        const cur = merged[key];
        if (!cur) {
            merged[key] = { ...other[key] };
        } else {
            merged[key] = {
                d: Math.max(cur.d, other[key].d),
                r: Math.max(cur.r, other[key].r)
            };
        }
    });
    return merged;
}

function readLocalTombstones() {
    try {
        return sanitizeTombstones(safeJsonParse(localStorage.getItem(TOMBSTONE_KEY), {}));
    } catch {
        return {};
    }
}

// scope / id の表記揺れを正規キーへ寄せる。
// 許容: ('wb', word) / ('dict', word) / ('fav', '<unit>:<qid>') /
//       ('fav:<unit>', qid) / ('ans', '<unit>:<qid>') / ('ans:<unit>', qid)
function tombstoneKeyFor(scope, id) {
    const sc = String(scope ?? '').trim();
    const rawId = String(id ?? '').trim();
    if (!sc || !rawId) return null;
    if (sc === 'wb') return `wb:${normalizeWbKey(rawId)}`;
    if (sc === 'dict') return `dict:${rawId}`;
    if (sc === 'fav' || sc === 'ans' || sc.startsWith('fav:') || sc.startsWith('ans:')) {
        return `${sc}:${rawId}`;
    }
    return `${sc}:${rawId}`;
}

// 正規キー以外の表記（dict の大文字小文字違い等）で記録された分も拾う
function tombstoneVariantKeys(scope, id) {
    const canonical = tombstoneKeyFor(scope, id);
    if (!canonical) return [];
    const keys = [canonical];
    const sc = String(scope ?? '').trim();
    const rawId = String(id ?? '').trim();
    if (sc === 'dict') {
        const normalized = `dict:${normalizeWbKey(rawId)}`;
        if (!keys.includes(normalized)) keys.push(normalized);
    }
    return keys;
}

function lookupTombstone(tombstones, scope, id) {
    if (!isPlainObject(tombstones)) return null;
    let found = null;
    tombstoneVariantKeys(scope, id).forEach((key) => {
        const entry = sanitizeTombstoneEntry(tombstones[key]);
        if (!entry) return;
        found = found
            ? { d: Math.max(found.d, entry.d), r: Math.max(found.r, entry.r) }
            : entry;
    });
    return found;
}

// 有効な削除か。ts を渡した場合は「その時刻のデータが削除対象か」まで判定する
function isActiveTombstone(entry, ts) {
    if (!entry || !(entry.d > entry.r)) return false;
    if (ts === undefined || ts === null) return true;
    return toTsMs(ts) <= entry.d;
}

function writeTombstone(scope, id, isDelete) {
    const canonical = tombstoneKeyFor(scope, id);
    if (!canonical) return null;
    const tombstones = readLocalTombstones();
    // 表記揺れキーは正規キーへ畳んでから更新する
    const prev = lookupTombstone(tombstones, scope, id) || { d: 0, r: 0 };
    tombstoneVariantKeys(scope, id).forEach((key) => { delete tombstones[key]; });
    const now = Date.now();
    // 同一ms内の削除→復活／復活→削除でも後勝ちが崩れないよう単調化する
    const entry = isDelete
        ? { d: Math.max(now, prev.r + 1, prev.d), r: prev.r }
        : { d: prev.d, r: Math.max(now, prev.d + 1, prev.r) };
    tombstones[canonical] = entry;
    syncDirty = true;
    try {
        // 通常の setItem 経由で保存し、同期トリガ（アップロード予約）に乗せる
        localStorage.setItem(TOMBSTONE_KEY, JSON.stringify(tombstones));
    } catch (e) {
        console.error('tombstone の保存に失敗しました:', e);
        syncHasError = true;
        refreshSyncState();
        return null;
    }
    refreshSyncState();
    return { ...entry };
}

function computeSyncState() {
    if (!currentUser) return 'logged-out';
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'offline';
    if (isUploading || isDownloading) return 'syncing';
    if (syncHasError) return 'error';
    if (uploadTimer || uploadPendingAfterCurrent || syncDirty) return 'pending';
    return 'idle';
}

function getSyncState() {
    return { state: computeSyncState(), lastSyncedAt };
}

const SYNC_STATE_LABELS = {
    idle: '同期済み',
    syncing: '同期中…',
    pending: '未送信あり',
    error: '同期エラー',
    offline: 'オフライン',
    'logged-out': '未ログイン'
};

function renderSyncStatus() {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('auth-logged-in');
    if (!container) return;
    let badge = document.getElementById('toeic-sync-status');
    if (!badge) {
        badge = document.createElement('span');
        badge.id = 'toeic-sync-status';
        badge.className = 'toeic-sync-status';
        badge.setAttribute('role', 'status');
        badge.setAttribute('aria-live', 'polite');
        container.appendChild(badge);
    }
    const { state } = getSyncState();
    badge.dataset.state = state;
    badge.textContent = SYNC_STATE_LABELS[state] || state;
    badge.title = lastSyncedAt
        ? `最終同期: ${new Date(lastSyncedAt).toLocaleString('ja-JP')}`
        : 'まだ同期されていません';
}

function refreshSyncState() {
    const snapshot = getSyncState();
    renderSyncStatus();
    if (snapshot.state === lastEmittedSyncState && snapshot.lastSyncedAt === lastEmittedSyncedAt) {
        return snapshot;
    }
    lastEmittedSyncState = snapshot.state;
    lastEmittedSyncedAt = snapshot.lastSyncedAt;
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function'
        && typeof CustomEvent !== 'undefined') {
        window.dispatchEvent(new CustomEvent('toeic-sync-state', { detail: snapshot }));
    }
    return snapshot;
}

// 他担当（test.html / wordbook.html 等）が使う公開API
if (typeof window !== 'undefined') {
    window.ToeicSync = {
        // 削除を記録する（d = now）。戻り値は記録後の { d, r }（失敗時 null）
        recordTombstone(scope, id) {
            return writeTombstone(scope, id, true);
        },
        // 復活を記録する（r = now、エントリは残す）。戻り値は { d, r }
        clearTombstone(scope, id) {
            return writeTombstone(scope, id, false);
        },
        // 有効な削除か。任意の第3引数 ts（ms / ISO文字列）を渡すと
        // 「ts 時点のデータが削除対象か」まで含めて判定する
        isTombstoned(scope, id, ts) {
            return isActiveTombstone(lookupTombstone(readLocalTombstones(), scope, id), ts);
        },
        // { state: 'idle'|'syncing'|'pending'|'error'|'offline'|'logged-out',
        //   lastSyncedAt: ms | null }
        getSyncState
    };
}

// --- ローカルの TOEIC データをすべて取得 ---
function getAllLocalToeicData() {
    const payload = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('toeic_')) {
            try {
                payload[key] = localStorage.getItem(key);
            } catch (e) {
                console.error(`キャッシュ ${key} の読み取りに失敗しました:`, e);
            }
        }
    }
    return payload;
}

// --- アップロード予約（デバウンス＋同時実行ガード） ---
function cancelPendingUpload() {
    if (uploadTimer) {
        clearTimeout(uploadTimer);
        uploadTimer = null;
    }
    uploadPendingAfterCurrent = false;
    refreshSyncState();
}

function scheduleUploadToCloud(delayMs = 800) {
    if (!currentUser || !supabaseClient || isSyncingFromServer) return;
    syncDirty = true;
    syncHasError = false;
    if (syncedUserId !== currentUser.id) {
        // 初回マージ未完了（ダウンロード失敗等）のまま全量スナップショットを上げると
        // 他端末がクラウドへ保存した分を消してしまう。先にダウンロードを再試行する
        // （マージ結果がクラウドと異なれば download 側でアップロードが予約される）
        if (Date.now() - lastDownloadAttemptAt >= 5000) {
            downloadDataFromCloud();
        }
        refreshSyncState();
        return;
    }
    if (uploadTimer) clearTimeout(uploadTimer);
    uploadTimer = setTimeout(() => {
        uploadTimer = null;
        uploadDataToCloud();
    }, delayMs);
    refreshSyncState();
}

function flushPendingUpload() {
    if (uploadTimer && currentUser && supabaseClient && !isSyncingFromServer) {
        clearTimeout(uploadTimer);
        uploadTimer = null;
        uploadDataToCloud();
    }
}

// --- localStorage への書き込みを監視して同期を予約 ---
const originalSetItem = localStorage.setItem;
localStorage.setItem = function (key, value) {
    originalSetItem.apply(this, arguments);
    if (key && key.startsWith('toeic_') && !isSyncingFromServer) {
        scheduleUploadToCloud();
    }
};

const originalRemoveItem = localStorage.removeItem;
localStorage.removeItem = function (key) {
    originalRemoveItem.apply(this, arguments);
    if (key && key.startsWith('toeic_') && !isSyncingFromServer) {
        scheduleUploadToCloud();
    }
};

window.addEventListener('pagehide', flushPendingUpload);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPendingUpload();
});

window.addEventListener('offline', () => refreshSyncState());
window.addEventListener('online', () => {
    refreshSyncState();
    // 復帰したら未送信分・失敗分を送り直す（初回未同期ならダウンロード再試行に回る）
    if (currentUser && (syncDirty || syncHasError)) scheduleUploadToCloud(500);
});

// ページ読み込み後、ログイン状態とパスワード再設定コールバックを監視
document.addEventListener('DOMContentLoaded', async () => {
    renderSyncStatus();
    if (!supabaseClient) {
        refreshSyncState();
        return;
    }

    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const isRecoveryHash = hashParams.get('type') === 'recovery';
    if (hashParams.get('error')) {
        // 期限切れ・使用済みのリカバリリンク等。無言で通常画面に戻さず再送へ誘導する
        setTimeout(() => {
            window.openLoginModal();
            window.switchToForgotMode();
            alert("⚠️ 再設定リンクが無効か、期限切れです。\nメールアドレスを入力して、新しい再設定メールを送信してください。");
            window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
        }, 300);
    } else if (isRecoveryHash) {
        setTimeout(() => {
            window.openLoginModal();
            switchToUpdatePasswordMode();
        }, 300);
    }

    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            currentUser = session.user;
            syncDirty = true;
            updateUserUI(currentUser.email);
            hasInitialSynced = true;
            await downloadDataFromCloud();
        } else {
            updateUserUI(null);
        }
    } catch (e) {
        console.warn('初期セッションの読み取りに失敗しました:', e);
        updateUserUI(currentUser ? currentUser.email : null);
    }
    refreshSyncState();

    // 注意: onAuthStateChange コールバック内で Supabase API を await すると
    // 認証ロックと競合してデッドロックしうるため、ダウンロードは setTimeout で逃がす
    supabaseClient.auth.onAuthStateChange((event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
            if (session) {
                currentUser = session.user;
                updateUserUI(currentUser.email);
            }
            window.openLoginModal();
            switchToUpdatePasswordMode();
            return;
        }

        if (session) {
            const isNewLogin = !currentUser || currentUser.id !== session.user.id;
            currentUser = session.user;
            updateUserUI(currentUser.email);

            if (event === 'INITIAL_SESSION' && hasInitialSynced) return;
            // SIGNED_IN は同一ユーザーで再発火しうる（タブ復帰等）。同期済みなら
            // 再ダウンロードしない。ただし初回ダウンロード失敗時は再試行する
            if (isNewLogin || syncedUserId !== session.user.id) {
                syncDirty = true;
                refreshSyncState();
                hasInitialSynced = true;
                setTimeout(() => { downloadDataFromCloud(); }, 0);
            }
        } else {
            currentUser = null;
            hasInitialSynced = false;
            syncedUserId = null;
            syncDirty = false;
            syncHasError = false;
            lastSyncedAt = null;
            cancelPendingUpload();
            updateUserUI(null);
        }
    });
});

// Supabase の英語エラーを「次に何をすべきか」が分かる文言へ変換する
function friendlyAuthError(error, fallback) {
    const msg = String((error && error.message) || error || '');
    const lower = msg.toLowerCase();
    console.error('Auth error:', msg);
    if (lower.includes('invalid login credentials')) {
        return 'メールアドレスまたはパスワードが正しくありません。確認して再度お試しください。\nパスワードをお忘れの場合は、ログイン画面の「パスワードをお忘れですか？」から再設定してください。';
    }
    if (lower.includes('email not confirmed')) {
        return 'メールアドレスの確認が完了していません。\n確認メールのリンクを開いて有効化してください。届いていない場合は迷惑メールフォルダをご確認ください。';
    }
    if (lower.includes('already registered') || lower.includes('already been registered')) {
        return 'このメールアドレスは登録済みです。そのままログインしてください。\nパスワードをお忘れの場合は、ログイン画面の「パスワードをお忘れですか？」から再設定してください。';
    }
    if (lower.includes('same password') || lower.includes('different from the old')) {
        return '新しいパスワードは現在のパスワードと異なるものにしてください。';
    }
    if (lower.includes('password should be') || lower.includes('weak password')) {
        return 'パスワードの条件を満たしていません。8〜18文字の「英字＋数字」の組み合わせにしてください。';
    }
    if (lower.includes('unable to validate email') || lower.includes('invalid email')) {
        return 'メールアドレスの形式が正しくありません。確認して再度お試しください。';
    }
    if (lower.includes('rate limit') || lower.includes('too many requests')) {
        return '操作が集中しています。少し待ってから再度お試しください。';
    }
    if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('load failed')) {
        return 'ネットワークに接続できませんでした。接続を確認して再度お試しください。';
    }
    if (lower.includes('session') && (lower.includes('expired') || lower.includes('missing') || lower.includes('not found'))) {
        return 'ログイン状態が切れています。再度ログインしてからお試しください。';
    }
    return fallback + (msg ? `\n（${msg}）` : '');
}

// 送信中はボタンを無効化して二重送信・無反応に見える状態を防ぐ
function setAuthBusy(busy) {
    const btn = document.getElementById('auth-submit-btn');
    if (!btn) return;
    btn.disabled = busy;
    btn.classList.toggle('opacity-60', busy);
    btn.setAttribute('aria-busy', String(busy));
}

// アカウント登録
async function handleSignUp(email, password) {
    if (!supabaseClient) return alert("サーバーに接続できませんでした。ネットワークを確認してページを再読み込みしてください。");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    setAuthBusy(true);
    try {
        const { data, error } = await supabaseClient.auth.signUp({ email, password });
        if (error) {
            alert("登録に失敗しました: " + friendlyAuthError(error, '時間をおいて再度お試しください。'));
        } else if (data && data.session) {
            // メール確認が無効な設定では登録と同時にログイン済みになる
            const passInput = document.getElementById('modal-password');
            if (passInput) passInput.value = '';
            alert("🎉 登録が完了し、自動でログインしました。クラウド同期が有効です。");
            window.closeLoginModal();
        } else if (data && data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
            // 登録済みメールでも成功扱いで返る設定のため、断定せず両方の案内を出す
            const safeEmail = escapeAuthHtml(email);
            showAuthSuccessState(
                "📩 メールをご確認ください",
                `<strong class="text-slate-900 font-mono">${safeEmail}</strong> が未登録の場合は確認メールを送信しました。メール内のリンクを開いて有効化してください。<br>登録済みの場合はそのままログインしてください。パスワードをお忘れの場合は再設定機能をご利用ください。<br>メールが届かない場合は迷惑メールフォルダをご確認ください。`
            );
        } else {
            const safeEmail = escapeAuthHtml(email);
            showAuthSuccessState(
                "📩 確認メールを送信しました",
                `<strong class="text-slate-900 font-mono">${safeEmail}</strong> 宛に確認メールを送信しました。<br>受信トレイでリンクを開いて有効化すると、すぐに学習を始められます。<br>メールが届かない場合は迷惑メールフォルダとアドレスの入力ミスをご確認ください。`
            );
        }
    } catch (e) {
        alert("登録に失敗しました: " + friendlyAuthError(e, '時間をおいて再度お試しください。'));
    } finally {
        isAuthSubmitting = false;
        setAuthBusy(false);
    }
}

// ログイン
async function handleSignIn(email, password) {
    if (!supabaseClient) return alert("サーバーに接続できませんでした。ネットワークを確認してページを再読み込みしてください。");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    setAuthBusy(true);
    try {
        const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) {
            alert("ログインに失敗しました: " + friendlyAuthError(error, '時間をおいて再度お試しください。'));
        } else {
            const passInput = document.getElementById('modal-password');
            if (passInput) passInput.value = '';
            alert("ログインしました。クラウド同期が有効です。");
            window.closeLoginModal();
        }
    } catch (e) {
        alert("ログインに失敗しました: " + friendlyAuthError(e, '時間をおいて再度お試しください。'));
    } finally {
        isAuthSubmitting = false;
        setAuthBusy(false);
    }
}

// ログアウト前に未送信分を確実に送る。ローカルは退出時に全削除されるため、
// debounce 待ち・送信中・未同期のいずれもここで解消してから退出する
async function flushUploadBeforeLogout() {
    if (!currentUser || !supabaseClient) return true;
    if (uploadTimer) {
        clearTimeout(uploadTimer);
        uploadTimer = null;
    }
    if (syncedUserId !== currentUser.id) {
        await downloadDataFromCloud();
        // マージ側が予約したアップロードは直後の直接アップロードで代替する
        if (uploadTimer) {
            clearTimeout(uploadTimer);
            uploadTimer = null;
        }
    }
    let ok = await uploadDataToCloud();
    const deadline = Date.now() + 8000;
    while ((isUploading || uploadPendingAfterCurrent || uploadTimer) && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        if (uploadTimer && !isUploading) {
            clearTimeout(uploadTimer);
            uploadTimer = null;
            ok = await uploadDataToCloud();
        }
    }
    if (isUploading || uploadPendingAfterCurrent || uploadTimer) return false;
    return ok !== false;
}

// ログアウト
async function handleLogout() {
    if (!supabaseClient || isLoggingOut) return;
    if (!confirm("ログアウトしますか？（クラウドの同期データは保持され、この端末のデータは削除されます）")) return;

    isLoggingOut = true;
    try {
        const flushed = await flushUploadBeforeLogout();
        if (!flushed && !confirm(
            "⚠️ 最新データがクラウドに保存されたことを確認できませんでした（オフラインの可能性があります）。\n" +
            "今ログアウトするとこの端末のデータが削除され、未同期の進捗が失われる場合があります。\nそれでもログアウトしますか？"
        )) {
            return;
        }

        const { error } = await supabaseClient.auth.signOut();
        if (error) {
            alert("ログアウトに失敗しました: " + friendlyAuthError(error, '時間をおいて再度お試しください。'));
            return;
        }

        currentUser = null;
        hasInitialSynced = false;
        syncedUserId = null;
        syncDirty = false;
        syncHasError = false;
        lastSyncedAt = null;
        isSyncingFromServer = true;
        try {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('toeic_')) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach((k) => originalRemoveItem.call(localStorage, k));
        } finally {
            isSyncingFromServer = false;
        }

        alert("ログアウトしました");
        window.location.reload();
    } catch (e) {
        alert("ログアウトに失敗しました: " + friendlyAuthError(e, '時間をおいて再度お試しください。'));
    } finally {
        isLoggingOut = false;
    }
}

// パスワード再設定メールの送信
async function handleForgotPassword(email) {
    if (!supabaseClient) return alert("サーバーに接続できませんでした。ネットワークを確認してページを再読み込みしてください。");
    if (!email) return alert("⚠️ パスワードを再設定するメールアドレスを入力してください。");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    setAuthBusy(true);
    try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + window.location.pathname
        });

        if (error) {
            alert("❌ 送信に失敗しました: " + friendlyAuthError(error, '時間をおいて再度お試しください。'));
        } else {
            const safeEmail = escapeAuthHtml(email);
            showAuthSuccessState(
                "🚀 再設定メールを送信しました",
                `<strong class="text-slate-900 font-mono">${safeEmail}</strong> が登録済みの場合、再設定メールを送信します。<br>メール内のリンクから早めにパスワードを変更してください（リンクには有効期限があります。期限切れの場合は再送信できます）。<br>メールが届かない場合は迷惑メールフォルダとアドレスの入力ミスをご確認ください。`
            );
        }
    } catch (e) {
        alert("❌ 送信に失敗しました: " + friendlyAuthError(e, '時間をおいて再度お試しください。'));
    } finally {
        isAuthSubmitting = false;
        setAuthBusy(false);
    }
}

// パスワードの変更
async function handleUpdatePassword(newPassword) {
    if (!supabaseClient) return alert("サーバーに接続できませんでした。ネットワークを確認してページを再読み込みしてください。");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    setAuthBusy(true);
    try {
        const { error } = await supabaseClient.auth.updateUser({ password: newPassword });

        if (error) {
            alert("❌ 変更に失敗しました: " + friendlyAuthError(error, '時間をおいて再度お試しください。'));
        } else {
            const passInput = document.getElementById('modal-password');
            if (passInput) passInput.value = '';
            alert("🎉 パスワードを変更しました。次回ログイン時は新しいパスワードをご利用ください。");
            window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
            window.closeLoginModal();
        }
    } catch (e) {
        alert("❌ 変更に失敗しました: " + friendlyAuthError(e, '時間をおいて再度お試しください。'));
    } finally {
        isAuthSubmitting = false;
        setAuthBusy(false);
    }
}

// クラウドから全データを取得してマージ
async function downloadDataFromCloud() {
    if (!currentUser || !supabaseClient) return false;
    if (downloadInFlightUserId === currentUser.id) return false;
    const userId = currentUser.id;
    downloadInFlightUserId = userId;
    lastDownloadAttemptAt = Date.now();
    isDownloading = true;
    refreshSyncState();
    try {
        return await downloadDataFromCloudInner(userId);
    } finally {
        if (downloadInFlightUserId === userId) downloadInFlightUserId = null;
        isDownloading = false;
        refreshSyncState();
    }
}

async function downloadDataFromCloudInner(userId) {
    const { data, error } = await supabaseClient
        .from('user_progress')
        .select('*')
        .eq('user_id', userId)
        .single();

    // 取得中にユーザーが切り替わっていたら、別ユーザーのデータを混ぜない
    if (!currentUser || currentUser.id !== userId) return false;

    if (error && error.code !== 'PGRST116') {
        console.error('クラウドデータの取得に失敗しました:', error.message);
        syncHasError = true;
        return false;
    }

    if (!data) {
        // クラウドにまだ行が無い初回ログイン時：
        // ローカルに既存データがあれば初回アップロードする
        // （次回 setItem まで上がらず、ログアウト時のローカル全削除で失われるため）
        let hasLocalToeicData = false;
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('toeic_')) { hasLocalToeicData = true; break; }
        }
        syncedUserId = userId;
        syncHasError = false;
        lastSyncedAt = Date.now();
        if (hasLocalToeicData) {
            scheduleUploadToCloud(800);
        } else {
            syncDirty = false;
        }
        return true;
    }

    if (data && isPlainObject(data.dict_notebook)) {
        let shouldUploadMerged = false;
        isSyncingFromServer = true;
        try {
            shouldUploadMerged = mergeLocalAndCloudData(data.dict_notebook);
        } catch (e) {
            // マージ失敗時は同期済みにせず、アップロードでクラウドを壊さない
            console.error('クラウドデータのマージに失敗しました:', e);
            syncHasError = true;
            return false;
        } finally {
            isSyncingFromServer = false;
        }
        syncedUserId = userId;

        // 各ページの UI 更新
        if (typeof calculateAndRenderStats === 'function') calculateAndRenderStats();
        if (typeof filterToeicModules === 'function') filterToeicModules();
        if (typeof renderDictNotebook === 'function') renderDictNotebook();
        if (typeof updateDashboardStats === 'function') updateDashboardStats();
        if (typeof window.onAuthDataMerged === 'function') window.onAuthDataMerged();
        window.dispatchEvent(new CustomEvent('toeic-data-synced'));

        syncHasError = false;
        lastSyncedAt = Date.now();
        if (shouldUploadMerged) {
            scheduleUploadToCloud(800);
        } else {
            syncDirty = false;
        }
        return true;
    }

    // dict_notebook が想定外の形式: 全量アップロードで上書き破壊しないよう
    // 同期済み扱いにせず、アップロードを止めたままにする
    console.error('クラウドデータの形式が想定外のため、保護のためアップロードを停止しています');
    syncHasError = true;
    return false;
}

// 新単語帳配列（toeic_my_wordbook_v1）のインクリメンタルマージ
// tombstones を渡さない場合はローカルの tombstone を使う。
// 有効な削除（d > r）があり、かつエントリの更新時刻（生データの
// updatedAt / createdAt。無ければ 0）が d 以前のものは除外する。
// 正規化が「現在時刻」を補完してしまう前に生データで判定するのが要点。
function mergeWordbookLists(localArr, cloudArr, tombstones) {
    const tombs = isPlainObject(tombstones) ? tombstones : readLocalTombstones();
    const map = new Map();
    const order = [];

    const ingest = (list) => {
        if (!Array.isArray(list)) return;
        list.forEach((raw, idx) => {
            const item = normalizeWbEntry(raw, idx);
            if (!item) return;
            const key = normalizeWbKey(item.word);
            if (!key) return;

            const rawUpdatedMs = toTsMs(raw && (raw.updatedAt ?? raw.createdAt));
            if (isActiveTombstone(lookupTombstone(tombs, 'wb', key), rawUpdatedMs)) return;

            if (!map.has(key)) {
                map.set(key, item);
                order.push(key);
                return;
            }

            const existing = map.get(key);
            const existingUpd = toTsMs(existing.updatedAt || existing.createdAt);
            const incomingUpd = toTsMs(item.updatedAt || item.createdAt);
            const newer = incomingUpd >= existingUpd ? item : existing;
            const older = incomingUpd >= existingUpd ? existing : item;

            const existingCreated = toTsMs(existing.createdAt);
            const incomingCreated = toTsMs(item.createdAt);
            const earliestCreated = (existingCreated > 0 && incomingCreated > 0)
                ? (existingCreated <= incomingCreated ? existing.createdAt : item.createdAt)
                : (existingCreated > 0 ? existing.createdAt : item.createdAt);

            const drillCorrect = Math.max(existing.drillCorrect || 0, item.drillCorrect || 0);
            const drillAttempts = Math.max(drillCorrect, existing.drillAttempts || 0, item.drillAttempts || 0);

            map.set(key, {
                ...older,
                ...newer,
                id: existing.id,
                meaning: newer.meaning || older.meaning,
                pos: newer.pos || older.pos,
                example: newer.example || older.example,
                note: newer.note || older.note,
                unit: newer.unit || older.unit,
                book: newer.book || older.book,
                // mastered は OR ではなく updatedAt が新しい側を採用する
                // （習得解除が他端末へ伝播するように）
                mastered: Boolean(newer.mastered),
                drillCorrect,
                drillAttempts,
                createdAt: earliestCreated,
                updatedAt: newer.updatedAt || older.updatedAt
            });
        });
    };

    ingest(cloudArr);
    ingest(localArr);

    return order.map((k) => map.get(k));
}

// 回答1件の時刻（新形式は ts、旧形式は無し = 0）
function answeredEntryTs(entry) {
    return isPlainObject(entry) ? toTsMs(entry.ts) : 0;
}

// コアのマージ処理。戻り値は「マージ結果をクラウドへ送り返す必要があるか」。
// tombstone を最初にマージし、その結果で各データの削除を判定する。
// tombstone が一切無い旧データでは、従来どおり片側のみのキーは素通しする。
function mergeLocalAndCloudData(cloudData) {
    let changedForCloud = false;
    const localKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('toeic_')) localKeys.push(k);
    }
    const allKeys = new Set([...localKeys, ...Object.keys(cloudData)]);

    // 1. tombstone 自体を先にマージ（d / r それぞれ max）
    const localTombRaw = localStorage.getItem(TOMBSTONE_KEY);
    const rawCloudTomb = cloudData[TOMBSTONE_KEY];
    const cloudTombRaw = rawCloudTomb === undefined || rawCloudTomb === null
        ? undefined
        : (typeof rawCloudTomb === 'string' ? rawCloudTomb : JSON.stringify(rawCloudTomb));
    const tombstones = mergeTombstoneObjects(
        safeJsonParse(localTombRaw, {}),
        safeJsonParse(cloudTombRaw, {})
    );
    const hasTombstones = Object.keys(tombstones).length > 0;
    if (localTombRaw !== null || cloudTombRaw !== undefined) {
        const mergedTombRaw = JSON.stringify(tombstones);
        originalSetItem.call(localStorage, TOMBSTONE_KEY, mergedTombRaw);
        if (mergedTombRaw !== cloudTombRaw) changedForCloud = true;
    }

    const isKnownMergeKey = (key) =>
        key === WORDBOOK_KEY ||
        key === 'toeic_dict_notebook' ||
        key.startsWith('toeic_ghost_favorites_') ||
        key.startsWith('toeic_bookmarks_') ||
        key.startsWith('toeic_answered_list_');

    allKeys.forEach((key) => {
        if (!key || !key.startsWith('toeic_') || key === TOMBSTONE_KEY) return;

        const localRaw = localStorage.getItem(key);
        const rawCloudVal = cloudData[key];
        const cloudRaw = rawCloudVal === undefined || rawCloudVal === null
            ? undefined
            : (typeof rawCloudVal === 'string' ? rawCloudVal : JSON.stringify(rawCloudVal));

        // tombstone がある場合は片側のみ・両側同一でも削除判定を通す
        // （クラウドにだけ残った削除済みデータの復活を防ぐ）
        const needsMerge = isKnownMergeKey(key)
            && (hasTombstones || (localRaw !== null && cloudRaw !== undefined));

        if (!needsMerge) {
            // 従来動作: 片側のみは素通し、両側同一は無変更
            if (localRaw === null && cloudRaw !== undefined) {
                originalSetItem.call(localStorage, key, cloudRaw);
                return;
            }
            if (localRaw !== null && cloudRaw === undefined) {
                changedForCloud = true;
                return;
            }
            if (localRaw === cloudRaw) return;
        } else if (localRaw !== null && localRaw === cloudRaw && !hasTombstones) {
            return;
        }

        if (key === WORDBOOK_KEY) {
            const localList = localRaw === null ? [] : safeJsonParse(localRaw, null);
            const cloudList = cloudRaw === undefined ? [] : safeJsonParse(cloudRaw, null);
            if (!Array.isArray(localList) || !Array.isArray(cloudList)) {
                // 想定外の形式は壊さずローカル優先（無ければクラウド素通し）
                if (localRaw !== null) {
                    originalSetItem.call(localStorage, key, localRaw);
                    changedForCloud = true;
                } else if (cloudRaw !== undefined) {
                    originalSetItem.call(localStorage, key, cloudRaw);
                }
                return;
            }
            const mergedRaw = JSON.stringify(mergeWordbookLists(localList, cloudList, tombstones));
            originalSetItem.call(localStorage, key, mergedRaw);
            if (mergedRaw !== cloudRaw) changedForCloud = true;
        } else if (key === 'toeic_dict_notebook') {
            const localDict = localRaw === null ? {} : safeJsonParse(localRaw, null);
            const cloudDict = cloudRaw === undefined ? {} : safeJsonParse(cloudRaw, null);
            if (!isPlainObject(localDict) || !isPlainObject(cloudDict)) {
                if (localRaw !== null) {
                    originalSetItem.call(localStorage, key, localRaw);
                    changedForCloud = true;
                } else if (cloudRaw !== undefined) {
                    originalSetItem.call(localStorage, key, cloudRaw);
                }
                return;
            }
            const mergedDict = {};
            const allWords = new Set([...Object.keys(localDict), ...Object.keys(cloudDict)]);
            allWords.forEach((word) => {
                const localWord = isPlainObject(localDict[word]) ? localDict[word] : null;
                const cloudWord = isPlainObject(cloudDict[word]) ? cloudDict[word] : null;
                const newestTs = Math.max(
                    localWord ? toTsMs(localWord.ts) : 0,
                    cloudWord ? toTsMs(cloudWord.ts) : 0
                );
                if (isActiveTombstone(lookupTombstone(tombstones, 'dict', word), newestTs)) return;

                if (!localWord && cloudWord) {
                    mergedDict[word] = { ...cloudWord };
                } else if (localWord && !cloudWord) {
                    mergedDict[word] = { ...localWord };
                } else if (localWord && cloudWord) {
                    const localTs = toTsMs(localWord.ts);
                    const cloudTs = toTsMs(cloudWord.ts);
                    const merged = cloudTs >= localTs
                        ? { ...cloudWord }
                        : { ...localWord };
                    if (!merged.note) {
                        merged.note = localWord.note || cloudWord.note || '';
                    }
                    merged.count = Math.max(localWord.count || 0, cloudWord.count || 0);
                    merged.streak = Math.max(localWord.streak || 0, cloudWord.streak || 0);
                    mergedDict[word] = merged;
                }
            });
            const mergedRaw = JSON.stringify(mergedDict);
            originalSetItem.call(localStorage, key, mergedRaw);
            if (mergedRaw !== cloudRaw) changedForCloud = true;
        } else if (key.startsWith('toeic_ghost_favorites_') || key.startsWith('toeic_bookmarks_')) {
            const isBookmark = key.startsWith('toeic_bookmarks_');
            const unit = key.slice(isBookmark ? 'toeic_bookmarks_'.length : 'toeic_ghost_favorites_'.length);
            const tombScope = isBookmark ? 'bm' : 'fav';
            const localFavs = localRaw === null ? [] : safeJsonParse(localRaw, null);
            const cloudFavs = cloudRaw === undefined ? [] : safeJsonParse(cloudRaw, null);
            if (Array.isArray(localFavs) && Array.isArray(cloudFavs)) {
                const mergedFavs = Array.from(new Set([...localFavs, ...cloudFavs]))
                    .filter((qid) => !isActiveTombstone(
                        lookupTombstone(tombstones, tombScope, `${unit}:${qid}`)
                    ) && !isActiveTombstone(
                        lookupTombstone(tombstones, tombScope, `${unit}:*`)
                    ));
                const mergedRaw = JSON.stringify(mergedFavs);
                originalSetItem.call(localStorage, key, mergedRaw);
                if (mergedRaw !== cloudRaw) changedForCloud = true;
            } else if (localRaw !== null) {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
            } else if (cloudRaw !== undefined) {
                originalSetItem.call(localStorage, key, cloudRaw);
            }
        } else if (key.startsWith('toeic_answered_list_')) {
            const unit = key.slice('toeic_answered_list_'.length);
            const localObj = localRaw === null ? {} : safeJsonParse(localRaw, null);
            const cloudObj = cloudRaw === undefined ? {} : safeJsonParse(cloudRaw, null);
            if (isPlainObject(localObj) && isPlainObject(cloudObj)) {
                const mergedObj = {};
                const allQids = new Set([...Object.keys(cloudObj), ...Object.keys(localObj)]);
                allQids.forEach((qid) => {
                    const hasLocal = Object.prototype.hasOwnProperty.call(localObj, qid);
                    const hasCloud = Object.prototype.hasOwnProperty.call(cloudObj, qid);
                    let chosen;
                    if (hasLocal && hasCloud) {
                        // ts がある場合は新しい方（LWW）。同点・旧形式同士は
                        // 従来どおりローカル優先
                        chosen = answeredEntryTs(localObj[qid]) >= answeredEntryTs(cloudObj[qid])
                            ? localObj[qid]
                            : cloudObj[qid];
                    } else {
                        chosen = hasLocal ? localObj[qid] : cloudObj[qid];
                    }
                    if (isActiveTombstone(
                        lookupTombstone(tombstones, 'ans', `${unit}:${qid}`),
                        answeredEntryTs(chosen)
                    ) || isActiveTombstone(
                        lookupTombstone(tombstones, 'ans', `${unit}:*`),
                        answeredEntryTs(chosen)
                    )) return;
                    mergedObj[qid] = chosen;
                });
                const mergedRaw = JSON.stringify(mergedObj);
                originalSetItem.call(localStorage, key, mergedRaw);
                if (mergedRaw !== cloudRaw) changedForCloud = true;
            } else if (localRaw !== null) {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
            } else if (cloudRaw !== undefined) {
                originalSetItem.call(localStorage, key, cloudRaw);
            }
        } else if (
            key.startsWith('toeic_total_') ||
            key.startsWith('toeic_correct_') ||
            key.startsWith('toeic_review_count_')
        ) {
            const localNum = parseInt(localRaw, 10) || 0;
            const cloudNum = parseInt(cloudRaw, 10) || 0;
            const mergedRaw = Math.max(localNum, cloudNum).toString();
            originalSetItem.call(localStorage, key, mergedRaw);
            if (mergedRaw !== cloudRaw) changedForCloud = true;
        } else {
            // その他の未知キー: 従来どおりローカル優先
            if (localRaw !== null) {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
            } else if (cloudRaw !== undefined) {
                originalSetItem.call(localStorage, key, cloudRaw);
            }
        }
    });

    return changedForCloud;
}

// 全データをクラウドへアップロード
async function uploadDataToCloud() {
    if (!currentUser || !supabaseClient || isSyncingFromServer) return false;
    // 初回マージ未完了の全量アップロードはクラウド側だけのデータを消すため禁止
    if (syncedUserId !== currentUser.id) return false;
    if (isUploading) {
        uploadPendingAfterCurrent = true;
        refreshSyncState();
        return false;
    }

    const userId = currentUser.id;
    isUploading = true;
    refreshSyncState();
    try {
        const allToeicData = getAllLocalToeicData();
        const { error } = await supabaseClient
            .from('user_progress')
            .upsert({
                user_id: userId,
                dict_notebook: allToeicData,
                updated_at: new Date().toISOString()
            });
        if (error) {
            console.error('クラウドへのアップロードに失敗しました:', error.message);
            syncHasError = true;
            return false;
        }
        syncHasError = false;
        lastSyncedAt = Date.now();
        if (!uploadPendingAfterCurrent) syncDirty = false;
        return true;
    } catch (e) {
        console.error('クラウドへのアップロードで例外が発生しました:', e);
        syncHasError = true;
        return false;
    } finally {
        isUploading = false;
        if (uploadPendingAfterCurrent && currentUser && supabaseClient && !isSyncingFromServer) {
            uploadPendingAfterCurrent = false;
            scheduleUploadToCloud(500);
        }
        refreshSyncState();
    }
}

// ヘッダーの認証UIを切り替え
function updateUserUI(email) {
    const loggedOutDiv = document.getElementById('auth-logged-out');
    const loggedInDiv = document.getElementById('auth-logged-in');
    const emailDisplay = document.getElementById('user-email-display');
    const avatar = document.getElementById('user-avatar');

    if (loggedOutDiv && loggedInDiv) {
        if (email) {
            loggedOutDiv.classList.add('hidden');
            loggedInDiv.classList.remove('hidden');
            if (emailDisplay) emailDisplay.textContent = email;
            if (avatar) avatar.textContent = email.charAt(0).toUpperCase();
        } else {
            loggedOutDiv.classList.remove('hidden');
            loggedInDiv.classList.add('hidden');
        }
    }
    refreshSyncState();
}

// モーダルのDOM状態を初期化
function resetAuthModalDOM() {
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const forgotBtn = document.getElementById('auth-forgot-btn');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');
    const switchBtn = document.getElementById('auth-switch-btn');

    if (emailInput) {
        emailInput.classList.remove('hidden');
        emailInput.placeholder = 'メールアドレス';
        emailInput.setAttribute('inputmode', 'email');
        emailInput.setAttribute('autocapitalize', 'none');
        emailInput.setAttribute('spellcheck', 'false');
    }
    if (passInput) {
        passInput.classList.remove('hidden');
        passInput.setAttribute('autocapitalize', 'none');
        passInput.setAttribute('spellcheck', 'false');
    }
    if (forgotBtn) forgotBtn.classList.remove('hidden');
    if (submitBtn) {
        submitBtn.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.className = DEFAULT_SUBMIT_BTN_CLASS;
    }
    if (switchText && switchText.parentElement) switchText.parentElement.classList.remove('hidden');
    if (switchBtn) switchBtn.classList.remove('hidden');
}

window.openLoginModal = function () {
    const modal = document.getElementById('login-modal');
    if (!modal) return;
    resetAuthModalDOM();
    currentAuthMode = 'register';
    window.toggleAuthMode();
    modal.classList.remove('hidden');
};

window.openRegisterModal = function () {
    const modal = document.getElementById('login-modal');
    if (!modal) return;
    resetAuthModalDOM();
    currentAuthMode = 'login';
    window.toggleAuthMode();
    modal.classList.remove('hidden');
};

window.closeLoginModal = function () {
    const modal = document.getElementById('login-modal');
    if (modal) modal.classList.add('hidden');
};

// ログイン／新規登録モードの切り替え
window.toggleAuthMode = function () {
    const title = document.getElementById('auth-modal-title');
    const desc = document.getElementById('auth-modal-desc');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');
    const switchBtn = document.getElementById('auth-switch-btn');
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const forgotBtn = document.getElementById('auth-forgot-btn');

    if (currentAuthMode === 'register' || currentAuthMode === 'forgot') {
        currentAuthMode = 'login';
        if (title) title.textContent = 'ログイン';
        if (desc) {
            desc.innerHTML = 'おかえりなさい。メールアドレスとパスワードを入力すると、クラウドの進捗を復元できます。';
        }
        if (emailInput) emailInput.classList.remove('hidden');
        if (passInput) {
            passInput.classList.remove('hidden');
            passInput.placeholder = 'パスワード';
            passInput.autocomplete = 'current-password';
        }
        if (forgotBtn) forgotBtn.classList.remove('hidden');
        if (submitBtn) {
            submitBtn.className = DEFAULT_SUBMIT_BTN_CLASS;
            submitBtn.textContent = 'ログインする';
            submitBtn.setAttribute('onclick', "submitAuth('login')");
        }
        if (switchText) switchText.textContent = '初めての方はこちら';
        if (switchBtn) {
            switchBtn.textContent = '新規登録へ';
            switchBtn.classList.remove('hidden');
        }
    } else {
        currentAuthMode = 'register';
        if (title) title.textContent = '新規登録';
        if (desc) {
            desc.innerHTML = '登録するとクラウド同期が有効になり、学習の進捗が失われにくくなります。';
        }
        if (emailInput) emailInput.classList.remove('hidden');
        if (passInput) {
            passInput.classList.remove('hidden');
            passInput.placeholder = 'パスワード（8〜18文字・英字＋数字）';
            passInput.autocomplete = 'new-password';
        }
        // バグ修正: forgotBtn.add('hidden') -> forgotBtn.classList.add('hidden')
        if (forgotBtn) forgotBtn.classList.add('hidden');
        if (submitBtn) {
            submitBtn.className = DEFAULT_SUBMIT_BTN_CLASS;
            submitBtn.textContent = '登録して始める';
            submitBtn.setAttribute('onclick', "submitAuth('register')");
        }
        if (switchText) switchText.textContent = 'アカウントをお持ちの方はこちら';
        if (switchBtn) {
            switchBtn.textContent = 'ログインへ';
            switchBtn.classList.remove('hidden');
        }
    }
};

// パスワード再設定画面へ
window.switchToForgotMode = function () {
    resetAuthModalDOM();
    currentAuthMode = 'forgot';
    const title = document.getElementById('auth-modal-title');
    const desc = document.getElementById('auth-modal-desc');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');
    const switchBtn = document.getElementById('auth-switch-btn');
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const forgotBtn = document.getElementById('auth-forgot-btn');

    if (title) title.textContent = 'パスワードの再設定';
    if (desc) {
        desc.innerHTML = '登録メールアドレスを入力すると、パスワード再設定用のリンクを送信します。';
    }
    if (emailInput) emailInput.classList.remove('hidden');
    if (passInput) passInput.classList.add('hidden');
    if (forgotBtn) forgotBtn.classList.add('hidden');
    if (submitBtn) {
        submitBtn.textContent = '再設定メールを送信';
        submitBtn.setAttribute('onclick', "submitAuth('forgot')");
    }
    if (switchText) switchText.textContent = 'パスワードを思い出しましたか？';
    if (switchBtn) {
        switchBtn.textContent = 'ログインへ戻る';
        switchBtn.classList.remove('hidden');
    }
};

// 新しいパスワード入力画面へ
function switchToUpdatePasswordMode() {
    resetAuthModalDOM();
    currentAuthMode = 'reset_new';
    const title = document.getElementById('auth-modal-title');
    const desc = document.getElementById('auth-modal-desc');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');
    const switchBtn = document.getElementById('auth-switch-btn');
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const forgotBtn = document.getElementById('auth-forgot-btn');

    if (title) title.textContent = '新しいパスワードの設定';
    if (desc) {
        desc.innerHTML = '<span class="text-emerald-700 font-medium">本人確認が完了しました。新しいパスワードを入力してください。</span>';
    }
    if (emailInput) emailInput.classList.add('hidden');
    if (passInput) {
        passInput.classList.remove('hidden');
        passInput.value = '';
        passInput.placeholder = '新しいパスワード（8〜18文字・英字＋数字）';
        passInput.autocomplete = 'new-password';
    }
    if (forgotBtn) forgotBtn.classList.add('hidden');
    if (submitBtn) {
        submitBtn.textContent = '保存してログイン';
        submitBtn.setAttribute('onclick', "submitAuth('reset_new')");
    }
    if (switchText) switchText.textContent = '安全な再設定セッションが有効です';
    if (switchBtn) switchBtn.classList.add('hidden');
}

// 入力欄を隠して案内パネルに切り替える
function showAuthSuccessState(title, htmlMessage) {
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const forgotBtn = document.getElementById('auth-forgot-btn');
    const titleEl = document.getElementById('auth-modal-title');
    const descEl = document.getElementById('auth-modal-desc');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');

    if (emailInput) emailInput.classList.add('hidden');
    if (passInput) passInput.classList.add('hidden');
    if (forgotBtn) forgotBtn.classList.add('hidden');

    if (titleEl) titleEl.textContent = title;
    if (descEl) {
        descEl.innerHTML = `
            <div class="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-3.5 my-2 text-left space-y-2">
                <div class="flex items-center space-x-1.5 font-bold text-xs text-emerald-800">
                    <span>📬 メールをご確認ください</span>
                </div>
                <p class="text-[11px] leading-relaxed font-medium">${htmlMessage}</p>
            </div>
            <p class="text-[10px] text-slate-400 text-center mt-2">確認が済んだらこの画面を閉じてください。</p>
        `;
    }

    if (submitBtn) {
        submitBtn.textContent = '閉じる';
        submitBtn.className = 'w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold transition text-xs cursor-pointer shadow-sm text-center block';
        submitBtn.setAttribute('onclick', 'closeLoginModal()');
    }

    if (switchText && switchText.parentElement) switchText.parentElement.classList.add('hidden');
}

// フォーム送信と入力チェック
window.submitAuth = function (type) {
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const email = emailInput ? emailInput.value.trim() : '';
    const pass = passInput ? passInput.value : '';

    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (type === 'forgot') {
        if (!email) {
            alert("⚠️ メールアドレスを入力してください。");
            if (emailInput) emailInput.focus();
            return;
        }
        if (!emailLooksValid) {
            alert("⚠️ メールアドレスの形式が正しくありません。確認して再度お試しください。");
            if (emailInput) emailInput.focus();
            return;
        }
        return handleForgotPassword(email);
    }

    if (type === 'reset_new') {
        if (!pass) {
            alert("⚠️ 新しいパスワードを入力してください。");
            if (passInput) passInput.focus();
            return;
        }
    } else {
        if (!email || !pass) {
            alert("⚠️ メールアドレスとパスワードを入力してください。");
            if (!email && emailInput) emailInput.focus();
            else if (passInput) passInput.focus();
            return;
        }
        if (!emailLooksValid) {
            alert("⚠️ メールアドレスの形式が正しくありません。確認して再度お試しください。");
            if (emailInput) emailInput.focus();
            return;
        }
    }

    if (type === 'register' || type === 'reset_new') {
        if (pass.length < 8) return alert("❌ パスワードが短すぎます。8文字以上にしてください。");
        if (pass.length > 18) return alert("❌ パスワードが長すぎます。18文字以内にしてください。");

        const hasNumber = /\d/.test(pass);
        const hasLetter = /[a-zA-Z]/.test(pass);
        const isAllSame = /^(.)\1+$/.test(pass);

        if (isAllSame || !hasNumber || !hasLetter) {
            return alert(
                "⚠️ パスワードが単純すぎます。\n\n" +
                "8〜18文字の「英字＋数字」の組み合わせにしてください。\n" +
                "💡 例: toeic2026, hunter888"
            );
        }
    }

    if (type === 'login') handleSignIn(email, pass);
    if (type === 'register') handleSignUp(email, pass);
    if (type === 'reset_new') handleUpdatePassword(pass);
};

// 未ログイン時の無料体験（3ユニットまで）の制限
window.checkAuthPermission = function (targetUnit) {
    if (currentUser) return true;

    const attemptedUnits = new Set();
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('toeic_total_')) {
            const unitName = key.replace('toeic_total_', '');
            const totalValue = parseInt(localStorage.getItem(key) || '0', 10);
            if (totalValue > 0) attemptedUnits.add(unitName);
        }
    }

    if (attemptedUnits.has(targetUnit)) return true;

    if (attemptedUnits.size >= 3) {
        alert(`💡 無料体験の上限に達しました。\n未ログインのまま ${attemptedUnits.size} ユニット分の記録があります。登録してログインすると、すべてのユニットと端末間のクラウド同期が使えます。`);
        window.openLoginModal();
        return false;
    }

    return true;
};