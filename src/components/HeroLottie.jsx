import React, { useCallback, useState } from "react";
import { DotLottieReact, setWasmUrl } from "@lottiefiles/dotlottie-react";

setWasmUrl("/dotlottie-player.wasm");

const HeroLottie = () => {
  const [lottieError, setLottieError] = useState(false);

  const handleDotLottieRef = useCallback((dotLottie) => {
    if (!dotLottie) return;
    dotLottie.addEventListener("loadError", () => setLottieError(true));
  }, []);

  if (lottieError) {
    return (
      <img
        src="/reactjs.svg"
        alt="Animasi Pengembang"
        className="w-48 h-48 object-contain opacity-90"
      />
    );
  }

  return (
    <DotLottieReact
      src="/Coding.json"
      loop
      autoplay
      dotLottieRefCallback={handleDotLottieRef}
      className="w-full h-full"
    />
  );
};

export default HeroLottie;
