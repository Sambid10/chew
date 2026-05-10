import Hero from "@/components/Hero/Hero";

export default function Home() {
  return (
    <div className="w-full relative overflow-hidden font-cavet">
      <Hero />
      <div className="h-[100vh] bg-white">
        <p className="text-black">Normal content here</p>
      </div>
       <div className="h-[100vh] bg-red-400">
        <p className="text-black">Normal content here</p>
      </div>
    </div>
  );
}