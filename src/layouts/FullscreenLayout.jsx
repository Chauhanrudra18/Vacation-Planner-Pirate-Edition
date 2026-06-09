function FullscreenLayout({ backgroundImage, children }) {
  return (
    <div
      className="min-h-screen w-full bg-size-[100%_100%] bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10 min-h-screen">
        {children}
      </div>
    </div>
  );
}

export default FullscreenLayout;