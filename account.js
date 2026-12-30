;(async function () {
  const config = window.cseFirebase
  const el = id => document.getElementById(id)
  const login = el('login'), logout = el('logout'), profile = el('profile')
  function message(text) {
    el('authMessage').textContent = text
    el('authMessage').hidden = !text
  }
  if (!config?.apiKey || !config.authDomain || !config.projectId) {
    el('account').hidden = false
    login.onclick = () => message('Đăng nhập Google chưa được kích hoạt. Bạn vẫn có thể xem trang với tư cách khách.')
    return
  }
  if (location.protocol === 'file:') {
    el('account').hidden = false
    login.onclick = () => message('Hãy mở website qua HTTPS hoặc máy chủ localhost để đăng nhập Google.')
    return
  }
  const errors = {
    'auth/popup-blocked': 'Hãy cho phép cửa sổ bật lên rồi thử lại.',
    'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.',
    'auth/unauthorized-domain': 'Tên miền này chưa được phép đăng nhập trong Firebase.',
    'auth/operation-not-allowed': 'Dự án chưa bật đăng nhập Google.',
    'auth/network-request-failed': 'Kiểm tra kết nối mạng rồi thử lại.',
    'auth/web-storage-unsupported': 'Hãy cho phép trình duyệt lưu dữ liệu trang web.'
  }
  function failure(error) {
    message(errors[error.code] || 'Không thể kết nối với dịch vụ tài khoản. Hãy tải lại trang.')
  }
  try {
    const [app, sdk] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js')
    ])
    const auth = sdk.getAuth(app.initializeApp(config))
    auth.languageCode = 'vi'
    const provider = new sdk.GoogleAuthProvider()
    provider.setCustomParameters({prompt: 'select_account'})
    sdk.onAuthStateChanged(auth, user => {
      el('account').hidden = false
      login.hidden = !!user
      profile.hidden = !user
      profile.open = false
      el('displayName').textContent = user ? user.displayName || 'Tài khoản' : ''
      el('email').textContent = user?.email || ''
      const avatar = el('avatar')
      avatar.hidden = true
      avatar.removeAttribute('src')
      if (user?.photoURL?.startsWith('https://')) {
        avatar.onload = () => { avatar.hidden = false }
        avatar.src = user.photoURL
      }
      message('')
    }, failure)
    async function run(button, action) {
      button.disabled = true
      message('')
      try { await action() } catch (error) { failure(error) }
      finally { button.disabled = false }
    }
    login.onclick = () => run(login, () => sdk.signInWithPopup(auth, provider))
    logout.onclick = () => run(logout, () => sdk.signOut(auth))
    document.addEventListener('click', e => { if (!profile.contains(e.target)) profile.open = false })
    document.addEventListener('keydown', e => { if (e.key === 'Escape') profile.open = false })
  } catch (error) { failure(error) }
})()

