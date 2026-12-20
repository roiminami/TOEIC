// auth.js - 南式TOEIC鬼特訓 云端同步核心脚本 (修正・新単語帳対応版)

// ⚠️ Supabase 项目地址和 Anon 公钥（RLS を user_progress テーブルで必ず有効化してください）
const SUPABASE_URL = 'https://kejeprpbzznttoqsujkk.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlamVwcnBienpudHRvcXN1amtrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4MzU4MTMsImV4cCI6MjA5OTQxMTgxM30.J7ZUE5qBwdZCVPOraaEl4dfDLEwcxGDLocHfUtTJI0A';

let supabaseClient = null;

try {
    if (typeof supabase !== 'undefined') {
        supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        console.log("🚀 Supabase 客户端安全初始化成功");
    } else {
        console.error("❌ 错误：检测到网页未成功引入 Supabase CDN 脚本，请检查 HTML 底部！");
    }
} catch (e) {
    console.error("💥 Supabase 初始化失败:", e);
}

let currentUser = null;
let isSyncingFromServer = false;
let hasInitialSynced = false;
let currentAuthMode = 'register';
let isAuthSubmitting = false;

let uploadTimer = null;
let isUploading = false;
let uploadPendingAfterCurrent = false;

const WORDBOOK_KEY = 'toeic_my_wordbook_v1';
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
    const hasNewStats = raw.drillCorrect !== undefined || raw.drillAttempts !== undefined;
    const oldCorrect = Math.max(0, parseInt(raw.correctCount || 0, 10) || 0);
    const oldWrong = Math.max(0, parseInt(raw.wrongCount || 0, 10) || 0);
    const drillCorrect = hasNewStats
        ? Math.max(0, parseInt(raw.drillCorrect || 0, 10) || 0)
        : oldCorrect;
    const drillAttempts = hasNewStats
        ? Math.max(drillCorrect, parseInt(raw.drillAttempts || 0, 10) || 0)
        : oldCorrect + oldWrong;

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

// --- 获取本地所有的 TOEIC 数据 ---
function getAllLocalToeicData() {
    const payload = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('toeic_')) {
            try {
                payload[key] = localStorage.getItem(key);
            } catch (e) {
                console.error(`读取缓存 ${key} 失败:`, e);
            }
        }
    }
    return payload;
}

// --- 上传调度（防抖 + 并发保护） ---
function cancelPendingUpload() {
    if (uploadTimer) {
        clearTimeout(uploadTimer);
        uploadTimer = null;
    }
    uploadPendingAfterCurrent = false;
}

function scheduleUploadToCloud(delayMs = 800) {
    if (!currentUser || !supabaseClient || isSyncingFromServer) return;
    if (uploadTimer) clearTimeout(uploadTimer);
    uploadTimer = setTimeout(() => {
        uploadTimer = null;
        uploadDataToCloud();
    }, delayMs);
}

function flushPendingUpload() {
    if (uploadTimer && currentUser && supabaseClient && !isSyncingFromServer) {
        clearTimeout(uploadTimer);
        uploadTimer = null;
        uploadDataToCloud();
    }
}

// --- 本地存储全局实时拦截 ---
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

// 页面加载完毕后，监听登录状态及重置密码回调
document.addEventListener('DOMContentLoaded', async () => {
    if (!supabaseClient) return;

    const isRecoveryHash = Boolean(window.location.hash && window.location.hash.includes('type=recovery'));
    if (isRecoveryHash) {
        setTimeout(() => {
            window.openLoginModal();
            switchToUpdatePasswordMode();
        }, 300);
    }

    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            currentUser = session.user;
            updateUserUI(currentUser.email);
            hasInitialSynced = true;
            await downloadDataFromCloud();
        } else {
            updateUserUI(null);
        }
    } catch (e) {
        console.warn("读取初始化 Session 失败:", e);
    }

    supabaseClient.auth.onAuthStateChange(async (event, session) => {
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
            if (event === 'SIGNED_IN' || isNewLogin) {
                hasInitialSynced = true;
                await downloadDataFromCloud();
            }
        } else {
            currentUser = null;
            hasInitialSynced = false;
            cancelPendingUpload();
            updateUserUI(null);
        }
    });
});

// 处理账号注册
async function handleSignUp(email, password) {
    if (!supabaseClient) return alert("数据库未连接");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    try {
        const { error } = await supabaseClient.auth.signUp({ email, password });
        if (error) {
            alert("注册失败: " + error.message);
        } else {
            const safeEmail = escapeAuthHtml(email);
            showAuthSuccessState(
                "📩 验证邮件已发送！",
                `我们已向 <strong class="text-slate-900 font-mono">${safeEmail}</strong> 发送了一封激活邮件。<br>请前往您的收件箱点击验证链接，激活后即可畅快刷题。`
            );
        }
    } finally {
        isAuthSubmitting = false;
    }
}

// 处理登录
async function handleSignIn(email, password) {
    if (!supabaseClient) return alert("数据库未连接");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    try {
        const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) {
            alert("登录失败: " + error.message);
        } else {
            const passInput = document.getElementById('modal-password');
            if (passInput) passInput.value = '';
            alert("登录成功！全量同步已激活。");
            window.closeLoginModal();
        }
    } finally {
        isAuthSubmitting = false;
    }
}

// 处理退出登录
async function handleLogout() {
    if (!supabaseClient) return;
    if (!confirm("确定要退出登录吗？（您的云端同步数据将安全保留，本地数据将清空）")) return;

    cancelPendingUpload();
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        alert("退出登录失败: " + error.message);
        return;
    }

    currentUser = null;
    hasInitialSynced = false;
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

    alert("已安全退出登录");
    window.location.reload();
}

// 处理忘记密码
async function handleForgotPassword(email) {
    if (!supabaseClient) return alert("数据库未连接");
    if (!email) return alert("⚠️ 请先输入您需要找回密码的邮箱！");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + window.location.pathname
        });

        if (error) {
            alert("❌ 发送失败: " + error.message);
        } else {
            const safeEmail = escapeAuthHtml(email);
            showAuthSuccessState(
                "🚀 重置密码邮件已发送！",
                `系统已向 <strong class="text-slate-900 font-mono">${safeEmail}</strong> 发送了重置凭证。<br>请在 10 分钟内前往邮箱查看并点击安全链接修改您的密码。`
            );
        }
    } finally {
        isAuthSubmitting = false;
    }
}

// 处理重置密码
async function handleUpdatePassword(newPassword) {
    if (!supabaseClient) return alert("数据库未连接");
    if (isAuthSubmitting) return;
    isAuthSubmitting = true;
    try {
        const { error } = await supabaseClient.auth.updateUser({ password: newPassword });

        if (error) {
            alert("❌ 修改失败: " + error.message);
        } else {
            const passInput = document.getElementById('modal-password');
            if (passInput) passInput.value = '';
            alert("🎉 密码修改成功！新密码已生效，系统已自动为您登录。");
            window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
            window.closeLoginModal();
        }
    } finally {
        isAuthSubmitting = false;
    }
}

// 从云端数据库加载全部数据并执行增量合并
async function downloadDataFromCloud() {
    if (!currentUser || !supabaseClient) return;

    const { data, error } = await supabaseClient
        .from('user_progress')
        .select('*')
        .eq('user_id', currentUser.id)
        .single();

    if (error && error.code !== 'PGRST116') {
        console.error("加载云端同步备份失败:", error.message);
        return;
    }

    if (data && isPlainObject(data.dict_notebook)) {
        let shouldUploadMerged = false;
        isSyncingFromServer = true;
        try {
            shouldUploadMerged = mergeLocalAndCloudData(data.dict_notebook);
        } finally {
            isSyncingFromServer = false;
        }

        // 各ページの UI 更新
        if (typeof calculateAndRenderStats === 'function') calculateAndRenderStats();
        if (typeof filterToeicModules === 'function') filterToeicModules();
        if (typeof renderDictNotebook === 'function') renderDictNotebook();
        if (typeof updateDashboardStats === 'function') updateDashboardStats();
        if (typeof window.onAuthDataMerged === 'function') window.onAuthDataMerged();
        window.dispatchEvent(new CustomEvent('toeic-data-synced'));

        if (shouldUploadMerged) {
            scheduleUploadToCloud(800);
        }
    }
}

// 新単語帳配列（toeic_my_wordbook_v1）のインクリメンタルマージ
function mergeWordbookLists(localArr, cloudArr) {
    const map = new Map();
    const order = [];

    const ingest = (list) => {
        if (!Array.isArray(list)) return;
        list.forEach((raw, idx) => {
            const item = normalizeWbEntry(raw, idx);
            if (!item) return;
            const key = normalizeWbKey(item.word);
            if (!key) return;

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
                mastered: Boolean(existing.mastered || item.mastered),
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

// 核心智能合并算法
function mergeLocalAndCloudData(cloudData) {
    let changedForCloud = false;
    const localKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('toeic_')) localKeys.push(k);
    }
    const allKeys = new Set([...localKeys, ...Object.keys(cloudData)]);

    allKeys.forEach((key) => {
        if (!key || !key.startsWith('toeic_')) return;

        const localRaw = localStorage.getItem(key);
        const rawCloudVal = cloudData[key];
        const cloudRaw = rawCloudVal === undefined || rawCloudVal === null
            ? undefined
            : (typeof rawCloudVal === 'string' ? rawCloudVal : JSON.stringify(rawCloudVal));

        // 情况 A: 只有云端有，本地没有 -> 直接同步到本地
        if (localRaw === null && cloudRaw !== undefined) {
            originalSetItem.call(localStorage, key, cloudRaw);
            return;
        }
        // 情况 B: 只有本地有，云端没有 -> 保留本地，等待上传云端
        if (localRaw !== null && cloudRaw === undefined) {
            changedForCloud = true;
            return;
        }

        if (localRaw === cloudRaw) return;

        // 情况 C: 两边都有差异 -> 多维度特征合并
        if (key === WORDBOOK_KEY) {
            const localList = safeJsonParse(localRaw, []);
            const cloudList = safeJsonParse(cloudRaw, []);
            const mergedList = mergeWordbookLists(localList, cloudList);
            const mergedRaw = JSON.stringify(mergedList);
            originalSetItem.call(localStorage, key, mergedRaw);
            if (mergedRaw !== cloudRaw) changedForCloud = true;
        } else if (key === 'toeic_dict_notebook') {
            const localDict = safeJsonParse(localRaw, {});
            const cloudDict = safeJsonParse(cloudRaw, {});
            if (!isPlainObject(localDict) || !isPlainObject(cloudDict)) {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
                return;
            }
            const mergedDict = {};
            const allWords = new Set([...Object.keys(localDict), ...Object.keys(cloudDict)]);
            allWords.forEach((word) => {
                const localWord = isPlainObject(localDict[word]) ? localDict[word] : null;
                const cloudWord = isPlainObject(cloudDict[word]) ? cloudDict[word] : null;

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
        } else if (key.startsWith('toeic_ghost_favorites_')) {
            const localFavs = safeJsonParse(localRaw, []);
            const cloudFavs = safeJsonParse(cloudRaw, []);
            if (Array.isArray(localFavs) && Array.isArray(cloudFavs)) {
                const mergedRaw = JSON.stringify(Array.from(new Set([...localFavs, ...cloudFavs])));
                originalSetItem.call(localStorage, key, mergedRaw);
                if (mergedRaw !== cloudRaw) changedForCloud = true;
            } else {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
            }
        } else if (key.startsWith('toeic_answered_list_')) {
            const localObj = safeJsonParse(localRaw, null);
            const cloudObj = safeJsonParse(cloudRaw, null);
            if (isPlainObject(localObj) && isPlainObject(cloudObj)) {
                const mergedRaw = JSON.stringify({ ...cloudObj, ...localObj });
                originalSetItem.call(localStorage, key, mergedRaw);
                if (mergedRaw !== cloudRaw) changedForCloud = true;
            } else {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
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
            // 其他未知配置 -> 默认保留本地
            if (localRaw !== null) {
                originalSetItem.call(localStorage, key, localRaw);
                changedForCloud = true;
            }
        }
    });

    return changedForCloud;
}

// 打包上传云端
async function uploadDataToCloud() {
    if (!currentUser || !supabaseClient || isSyncingFromServer) return;
    if (isUploading) {
        uploadPendingAfterCurrent = true;
        return;
    }

    isUploading = true;
    try {
        const allToeicData = getAllLocalToeicData();
        const { error } = await supabaseClient
            .from('user_progress')
            .upsert({
                user_id: currentUser.id,
                dict_notebook: allToeicData,
                updated_at: new Date().toISOString()
            });
        if (error) console.error("全量同步至云端失败:", error.message);
    } catch (e) {
        console.error("全量同步至云端异常:", e);
    } finally {
        isUploading = false;
        if (uploadPendingAfterCurrent && currentUser && supabaseClient && !isSyncingFromServer) {
            uploadPendingAfterCurrent = false;
            scheduleUploadToCloud(500);
        }
    }
}

// 切换顶栏 UI 状态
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
}

// 动态重置并恢复弹窗 DOM 状态架构
function resetAuthModalDOM() {
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const forgotBtn = document.getElementById('auth-forgot-btn');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');
    const switchBtn = document.getElementById('auth-switch-btn');

    if (emailInput) emailInput.classList.remove('hidden');
    if (passInput) passInput.classList.remove('hidden');
    if (forgotBtn) forgotBtn.classList.remove('hidden');
    if (submitBtn) {
        submitBtn.classList.remove('hidden');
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

// 动态切换登录/注册模式状态机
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
        if (title) title.textContent = 'Sign In (登录账号)';
        if (desc) {
            desc.innerHTML = 'Welcome back! Sign in to restore your cloud progress.<br><span class="text-amber-700 font-medium">欢迎回来！输入邮箱和密码即可同步恢复所有进度。</span>';
        }
        if (emailInput) emailInput.classList.remove('hidden');
        if (passInput) {
            passInput.classList.remove('hidden');
            passInput.placeholder = 'Password (密码)';
        }
        if (forgotBtn) forgotBtn.classList.remove('hidden');
        if (submitBtn) {
            submitBtn.className = DEFAULT_SUBMIT_BTN_CLASS;
            submitBtn.textContent = 'Sign In (立即登录)';
            submitBtn.setAttribute('onclick', "submitAuth('login')");
        }
        if (switchText) switchText.textContent = 'New here? (新同学请先)';
        if (switchBtn) {
            switchBtn.textContent = 'Sign Up (去注册)';
            switchBtn.classList.remove('hidden');
        }
    } else {
        currentAuthMode = 'register';
        if (title) title.textContent = 'Create Account (注册新账号)';
        if (desc) {
            desc.innerHTML = 'Sign up first to activate your cloud sync space.<br><span class="text-amber-700 font-medium">请先注册以激活云端同步，防止刷题进度丢失。</span>';
        }
        if (emailInput) emailInput.classList.remove('hidden');
        if (passInput) {
            passInput.classList.remove('hidden');
            passInput.placeholder = 'Password (常用密码 8-18位字母+数字)';
        }
        // バグ修正: forgotBtn.add('hidden') -> forgotBtn.classList.add('hidden')
        if (forgotBtn) forgotBtn.classList.add('hidden');
        if (submitBtn) {
            submitBtn.className = DEFAULT_SUBMIT_BTN_CLASS;
            submitBtn.textContent = 'Get Started & Sign Up (立即注册并开始)';
            submitBtn.setAttribute('onclick', "submitAuth('register')");
        }
        if (switchText) switchText.textContent = 'Already have an account? (已有账号？)';
        if (switchBtn) {
            switchBtn.textContent = 'Sign In (去登录)';
            switchBtn.classList.remove('hidden');
        }
    }
};

// 切换至找回密码界面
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

    if (title) title.textContent = 'Reset Password (找回密码)';
    if (desc) {
        desc.innerHTML = 'Enter your email to receive a password reset link.<br><span class="text-amber-700 font-medium">请输入您的注册邮箱，系统将发送一封重置密码邮件。</span>';
    }
    if (emailInput) emailInput.classList.remove('hidden');
    if (passInput) passInput.classList.add('hidden');
    if (forgotBtn) forgotBtn.classList.add('hidden');
    if (submitBtn) {
        submitBtn.textContent = 'Send Reset Email (发送重置邮件)';
        submitBtn.setAttribute('onclick', "submitAuth('forgot')");
    }
    if (switchText) switchText.textContent = 'Remembered it? (想起密码了？)';
    if (switchBtn) {
        switchBtn.textContent = 'Back to Sign In (返回登录)';
        switchBtn.classList.remove('hidden');
    }
};

// 切换至输入新密码界面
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

    if (title) title.textContent = 'Setup New Password (设置新密码)';
    if (desc) {
        desc.innerHTML = 'Please enter your secure new password.<br><span class="text-emerald-700 font-medium">安全验证通过！请直接输入您的新密码。</span>';
    }
    if (emailInput) emailInput.classList.add('hidden');
    if (passInput) {
        passInput.classList.remove('hidden');
        passInput.value = '';
        passInput.placeholder = 'Enter New Password (新密码 8-18位字母+数字)';
    }
    if (forgotBtn) forgotBtn.classList.add('hidden');
    if (submitBtn) {
        submitBtn.textContent = 'Save & Sign In (保存新密码并登录)';
        submitBtn.setAttribute('onclick', "submitAuth('reset_new')");
    }
    if (switchText) switchText.textContent = 'Security Session Active (安全重置通道已激活)';
    if (switchBtn) switchBtn.classList.add('hidden');
}

// UX就地状态重组核心：隐藏输入框，转化为纯提示面板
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
                    <span>📬 Action Required / 需检查邮箱</span>
                </div>
                <p class="text-[11px] leading-relaxed font-medium">${htmlMessage}</p>
            </div>
            <p class="text-[10px] text-slate-400 text-center mt-2">处理完毕后关闭本窗即可。</p>
        `;
    }

    if (submitBtn) {
        submitBtn.textContent = '我知道了 (Close Alert)';
        submitBtn.className = 'w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold transition text-xs cursor-pointer shadow-sm text-center block';
        submitBtn.setAttribute('onclick', 'closeLoginModal()');
    }

    if (switchText && switchText.parentElement) switchText.parentElement.classList.add('hidden');
}

// 提交表单校验中心
window.submitAuth = function (type) {
    const emailInput = document.getElementById('modal-email');
    const passInput = document.getElementById('modal-password');
    const email = emailInput ? emailInput.value.trim() : '';
    const pass = passInput ? passInput.value : '';

    if (type === 'forgot') {
        if (!email) return alert("⚠️ 请输入邮箱地址！");
        return handleForgotPassword(email);
    }

    if (type === 'reset_new') {
        if (!pass) return alert("⚠️ 请输入新密码！");
    } else {
        if (!email || !pass) return alert("⚠️ 请输入邮箱和密码！");
    }

    if (type === 'register' || type === 'reset_new') {
        if (pass.length < 8) return alert("❌ 密码太短啦！请至少设置 8 位。");
        if (pass.length > 18) return alert("❌ 密码太长啦！请控制在 18 位以内。");

        const hasNumber = /\d/.test(pass);
        const hasLetter = /[a-zA-Z]/.test(pass);
        const isAllSame = /^(.)\1+$/.test(pass);

        if (isAllSame || !hasNumber || !hasLetter) {
            return alert(
                "⚠️ 密码太简单有风险！\n\n" +
                "请使用「字母 + 数字」的常用组合，长度为 8 到 18 位。\n" +
                "💡 例如: toeic2026, hunter888"
            );
        }
    }

    if (type === 'login') handleSignIn(email, pass);
    if (type === 'register') handleSignUp(email, pass);
    if (type === 'reset_new') handleUpdatePassword(pass);
};

// 未登录免费体验3个单元的权限拦截中心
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
        alert(`💡 体验额度已满：\n您当前未登录，本地已留下了 ${attemptedUnits.size} 个单元的特训记录。请注册并登录账号，解锁全量隐藏特训章节，并激活多端云同步！`);
        window.openLoginModal();
        return false;
    }

    return true;
};