import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

let _cache = null;
let _inflight = null;
const _subs = new Set();

const notify = () => _subs.forEach((cb) => cb(_cache));

async function fetchAll() {
  if (_cache) return _cache;
  if (_inflight) return _inflight;
  _inflight = axios.get(`${API}/content`).then((r) => {
    _cache = r.data;
    _inflight = null;
    notify();
    return _cache;
  });
  return _inflight;
}

export function useContent() {
  const [content, setContent] = useState(_cache);
  const [loading, setLoading] = useState(!_cache);

  useEffect(() => {
    let mounted = true;
    const sub = (c) => mounted && setContent(c);
    _subs.add(sub);
    if (!_cache) {
      fetchAll()
        .catch(() => {})
        .finally(() => mounted && setLoading(false));
    } else {
      setLoading(false);
    }
    return () => {
      mounted = false;
      _subs.delete(sub);
    };
  }, []);

  const refresh = useCallback(async () => {
    _cache = null;
    setLoading(true);
    await fetchAll();
    setLoading(false);
  }, []);

  return { content, loading, refresh };
}

export function updateCacheSection(section, data) {
  if (!_cache) return;
  _cache = { ..._cache, [section]: data };
  notify();
}

export async function saveSection(section, data, password) {
  const res = await axios.put(
    `${API}/content/${section}`,
    { section, data },
    { headers: { "X-Admin-Password": password } }
  );
  updateCacheSection(section, data);
  return res.data;
}

export async function resetSection(section, password) {
  const res = await axios.post(
    `${API}/content/${section}/reset`,
    {},
    { headers: { "X-Admin-Password": password } }
  );
  updateCacheSection(section, res.data.data);
  return res.data;
}
