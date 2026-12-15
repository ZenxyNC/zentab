import Silk from "./silk";
import WebThreads from "./webThreads";
import MagicRings from "./magicrings";
import LineSpiral from "./line-spiral";

export default function getBackground(backgroundName = "silk") {
  if (backgroundName.toLowerCase() == "silk") {
    return (
      <Silk
        color="#5227FF"
        sheenColor="#ffffff"
        speed={7}
        scale={1}
        rotation={0}
        sheen={0.2}
        depth={0.1}
        glow={0.8}
        noiseIntensity={1.5}
        mouseInteraction
        clickRipple={false}
        intro
        ripple={1}
        wave={1}
        variation={6}
        interactionStrength={1}
        fade={0}
        lightMode={false}
      />
    )
  } else if (backgroundName.toLowerCase() == "web_threads") {
    return (
      <WebThreads
        colors={["#2e0fff","#fb58ff"]}
        coreColor="#FFFFFF"
        threadCount={6}
        spread={0.3}
        lightMode={false}
        speed={0.2}
        frequency={4}
        taper={0.7}
        position={0.5}
        pinch={0.05}
        nodes={1}
        angle={24}
        glow={0.03}
        falloff={0.5}
        thickness={1.1}
        brightness={0.6}
        opacity={1}
        depth={0.36}
        pulses={0.15}
        mirror={true}
        shimmer
        fade={0}
        grain={0.05}
        intro
        mouseInteraction
        mouseStrength={0.5}
        pulseOnClick
        paused={false}
      />
    )
  } else if (backgroundName.toLowerCase() == "magic_rings") {
    return (
      <MagicRings
        color="#fb923c"
        colorTwo="#facaca"
        motion="pulse"
        ringCount={6}
        speed={1}
        lineThickness={2}
        glow={1}
        hoverScale={1.2}
        clickBurst
        baseRadius={0.2}
        radiusStep={0.14}
        expansion={0.2}
        taper={1.5}
        rotation={27}
        spin={0}
        tilt={-60}
        dispersion={0}
        grain={0.45}
        opacity={1}
        followMouse
        mouseInfluence={0.2}
        hoverIntensity={1.25}
        parallax={0.05}
        intro
      />
    )
  } else if (backgroundName == "line_spiral") {
    return (
      <LineSpiral
        colors={["#f2f5ff","#7fb2ff","#2f6bff"]}
        lines={5}
        layers={3}
        twist={0.55}
        speed={0.45}
        spin={0.08}
        streaks={0.6}
        glow={0.9}
        mouseInteraction
        clickBurst
        colorSpread={1}
        colorSpeed={1}
        direction="clockwise"
        thickness={1.8}
        warp={1}
        depth={1}
        blur={0.9}
        brightness={1}
        grain={0.25}
        fade={0}
        variation={10}
        opacity={1}
        intro
        mouseStrength={1}
        lightMode={false}
      />
    )
  } else if (backgroundName == "void") {
    return (
      <div className="w-full h-full bg-[#121214]" />
    )
  }
}