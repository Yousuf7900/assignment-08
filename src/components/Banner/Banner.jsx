import banner from "../../assets/banner.jpg";

const Banner = () => {
  return (
    <div className="text-center bg-[#9538E2] rounded-b-4xl pt-14 pb-52 relative overflow-visible">
      <div className="space-y-6 py-12 text-white">
        <h2 className="font-bold text-4xl md:text-6xl">
          Upgrade Your Tech Accessorize with <br /> Gadget Heaven Accessories
        </h2>
        <p className="text-base md:text-lg">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to <br /> the coolest accessories, we have
          it all!
        </p>
        <button className="btn btn-primary border rounded-4xl bg-white text-[#9538E2] font-bold py-5 px-8">Shop Now</button>
      </div>
<div className="absolute left-1/2 bottom-[-450px] transform -translate-x-1/2 border-2 rounded-4xl bg-[#FFFFFF4D] p-6 overflow-visible">
  <img
    src={banner}
    alt="Banner"
    className="w-[900px] max-w-[90vw] h-auto object-contain rounded-3xl"
  />
</div>
    </div>
  );
};

export default Banner;
