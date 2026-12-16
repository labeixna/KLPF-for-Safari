// Copyright (c) 2024-2026 SAYU
// This software is released under the MIT License, see LICENSE.

/**
 * @file 出席率・シラバス・掲示板で共用するKu-Port通信の補助処理を提供する。
 * Chrome APIで認証画面の作成・所有画面の終了・外部タブ検出・非表示HTML解析を管理する。
 * 各機能のジョブ、取得順序、キャッシュ、取消判断は呼び出し元が担当する。
 */
import { createFormBody } from './kuport-form.js';

import { parseDocumentRequest } from '../../offscreen/kuportParser.js';

/**
 * URLのホストがKu-Portか判定する。不正なURLは対象外とする。
 * @param {string|URL} url - 判定または通信の対象URL。
 * @returns {boolean} 条件を満たす場合はtrue。
 */
export function isKuportUrl(url) {
    try {
        return new URL(url).hostname === 'ku-port.sc.kogakuin.ac.jp';
    } catch {
        return false;
    }
}

/**
 * 拡張機能所有のタブを除外し、開いているKu-Portタブを列挙する。
 * @param {number[]} [excludedTabIds] - 外部タブの判定から除外する所有タブID。
 * @returns {Promise<object[]>} 除外対象以外のKu-Portタブ情報。
 */
export async function findOpenKuportTabs(excludedTabIds = []) {
    const excluded = new Set(excludedTabIds);
    const tabs = await chrome.tabs.query({});
    return tabs.filter((tab) => !excluded.has(tab.id)
        && isKuportUrl(tab.url || tab.pendingUrl || ''));
}

/**
 * 新しい応答に含まれる同名フィールドを置き換え、フォーム情報を更新する。
 * @param {Array<Array<string>>} baseFields - 更新前のフォームフィールド。
 * @param {Array<Array<string>>} nextFields - 応答から追加・置換するフォームフィールド。
 * @returns {Array<Array<string>>} 更新されたフォームフィールド。同名の旧値は置換済み。
 */
export function mergeFormFields(baseFields, nextFields) {
    const base = Array.isArray(baseFields) ? baseFields : [];
    const next = Array.isArray(nextFields) ? nextFields : [];
    if (next.length === 0) return base;
    const replacedNames = new Set(next.map(([name]) => String(name)));
    return [
        ...base.filter(([name]) => !replacedNames.has(String(name))),
        ...next,
    ];
}

/**
 * 文字列フィールドにJSFの送信元・実行対象・更新対象を加えたPOST本文を作る。
 * @param {Array<Array<string>>} fields - 名前と文字列値の組を並べた送信フィールド。
 * @param {string} source - JSF要求の送信元コンポーネントID。
 * @param {string} execute - JSFで処理するコンポーネントIDまたはキーワード。
 * @param {string} render - JSFで再描画するコンポーネントIDまたはキーワード。
 * @returns {URLSearchParams} JSFの部分要求情報を含む送信本文。
 */
export function createPartialFormBody(fields, source, execute, render) {
    const body = createFormBody(fields);
    body.set('javax.faces.partial.ajax', 'true');
    body.set('javax.faces.source', source);
    body.set('javax.faces.partial.execute', execute || source);
    body.set('javax.faces.partial.render', render || '@none');
    body.set(source, source);
    return body;
}

/**
 * Ku-PortのフォームPOSTに必要なヘッダーを作る。
 * @param {boolean} [partial=true] - JSFの部分要求用ヘッダーを付けるかどうか。
 * @returns {Object<string, string>} 通常POSTまたはJSF部分POSTのヘッダー。
 */
export function createKuportHeaders(partial = true) {
    const headers = {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    };
    if (partial) {
        headers['Faces-Request'] = 'partial/ajax';
        headers['X-Requested-With'] = 'XMLHttpRequest';
    }
    return headers;
}

// Safari のイベントページには DOMParser があり、別の文書を開く必要がない。
export async function ensureKuportParser() {}
export async function closeKuportParser() {}
export async function parseKuportDocument(type, payload) {
    return parseDocumentRequest(type, payload);
}

/**
 * 同じジョブの終了処理を共有し、タブ削除などの通知による二重実行を防ぐ。
 * @param {Function} finish - ジョブIDと終了状態を受け取る非同期の終了処理。
 * @returns {Function} 同じIDの終了処理が進行中なら、そのPromiseを返す関数。
 */
export function createKuportJobFinisher(finish) {
    const finishing = new Map();
    return (id, ...args) => {
        if (finishing.has(id)) return finishing.get(id);
        const operation = Promise.resolve().then(() => finish(id, ...args)).finally(() => {
            finishing.delete(id);
        });
        finishing.set(id, operation);
        return operation;
    };
}

/**
 * 拡張機能が作成したウィンドウと所有タブだけを閉じる。ユーザーのウィンドウ全体は閉じない。
 * @param {object} job - 要求ID・所有タブ・取得状態を持つジョブ情報。
 * @returns {Promise<void>} 所有する画面の終了。
 * @throws {Error} 終了操作に失敗し、所有画面がまだ残っている場合。
 */
export async function closeKuportLoginContext(job) {
    let closeError = null;
    let failedWindowId = null;
    const failedTabIds = new Set();
    if (Number.isInteger(job?.createdWindowId)) {
        try { await chrome.windows.remove(job.createdWindowId); }
        catch (error) {
            closeError = error;
            failedWindowId = job.createdWindowId;
        }
    }
    const tabIds = new Set(job?.tabIds || []);
    if (Number.isInteger(job?.helperTabId)) tabIds.add(job.helperTabId);
    for (const tabId of tabIds) {
        if (!Number.isInteger(tabId)) continue;
        try { await chrome.tabs.remove(tabId); }
        catch (error) {
            closeError = error;
            failedTabIds.add(tabId);
        }
    }
    if (closeError) {
        // 既に閉じている場合と、本当に終了操作が失敗した場合を区別する。
        const remainingTabs = await chrome.tabs.query({});
        if (remainingTabs.some(tab => failedTabIds.has(tab.id)
            || (Number.isInteger(failedWindowId) && tab.windowId === failedWindowId))) {
            throw closeError;
        }
    }
}

/**
 * 認証用の最小化ウィンドウを作る。作成できない場合は非アクティブタブへ切り替える。
 * @returns {Promise<object>} 認証用タブ、所有ウィンドウID、表示方式。
 */
export async function createKuportLoginContext() {
    let popupWindowId = null;
    try {
        const popupWindow = await chrome.windows.create({
            url: 'about:blank',
            type: 'popup',
            state: 'minimized',
            focused: false,
        });
        popupWindowId = popupWindow?.id;
        const tabs = popupWindow?.tabs?.length
            ? popupWindow.tabs
            : Number.isInteger(popupWindow?.id)
                ? await chrome.tabs.query({ windowId: popupWindow.id })
                : [];
        if (tabs[0]?.id !== undefined) {
            return {
                tab: tabs[0],
                createdWindowId: popupWindow.id,
                displayMode: 'minimized-window',
            };
        }
        if (Number.isInteger(popupWindow?.id)) await chrome.windows.remove(popupWindow.id);
    } catch (error) {
        if (Number.isInteger(popupWindowId)) {
            try { await chrome.windows.remove(popupWindowId); }
            catch { /* 作成に失敗したウィンドウがすでに閉じられている場合もある。 */ }
        }
        console.debug('[KLPF] 最小化したKu-portログイン画面を作成できませんでした。', error);
    }

    return {
        tab: await chrome.tabs.create({ active: false }),
        createdWindowId: null,
        displayMode: 'inactive-tab',
    };
}
