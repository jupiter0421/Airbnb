export default function LocationPart() {
  return (
    <div
      id="location"
      className="flex flex-col gap-5 py-[48px] border-b border-gray-300"
    >
      <p className="text-[22px] font-semibold">Where you'll be</p>
      <p className="text-[16px]">Taitō-ku, Tōkyō-to, Japan</p>
      <img
        src="./assets/images/In_Safe_Residential_Coffee_&_Bed/cec11202-d657-4224-8ba9-8684299bf69d.jpg"
        width={1000}
        height={480}
        className="w-full h-[480px] rounded-xl mb-[32px]"
      />
    </div>
  );
}
