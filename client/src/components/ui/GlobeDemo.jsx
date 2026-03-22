import Globe from "./globe";

export default function GlobeDemo({ routes }) {
  return (
    <div className="w-full flex items-center justify-center">

      {/* 🌍 Globe Container */}
      <div className="w-full h-[500px] flex items-center justify-center">
        <Globe routes={routes} />
      </div>

    </div>
  );
}