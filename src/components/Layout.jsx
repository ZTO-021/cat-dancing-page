/**
 * 페이지 레이아웃: 헤더 + 메인 콘텐츠 + 푸터.
 */
function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout__header">
        <h1 className="layout__title">춤추는 고양이 🐱</h1>
        <p className="layout__subtitle">
          버튼을 눌러 고양이를 춤추게 하고, 속도도 바꿔보세요!
        </p>
      </header>

      <main className="layout__main">{children}</main>

      <footer className="layout__footer">
        Made with React · CSS keyframes · 💛
      </footer>
    </div>
  );
}

export default Layout;
