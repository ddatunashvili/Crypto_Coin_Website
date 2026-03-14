const PatternBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#050816]">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            repeating-radial-gradient(
              circle at 0 0,
              rgba(255,255,255,0.25) 0,
              rgba(255,255,255,0.25) 1px,
              transparent 1px,
              transparent 20px
            )
          `,
        }}
      />
    </div>
  );
};

export default PatternBackground;
