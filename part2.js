const WIPE_TAG = 'wipe-v67';
if (safeGet('carFlipperWipe') !== WIPE_TAG) {
  ['carFlipperPlayers', 'carFlipperLog', 'carFlipperDialogs', 'carFlipperMyId'].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
  safeSet('carFlipperWipe', WIPE_TAG);
}
