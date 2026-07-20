import Image from "next/image";

export default function NotFound() {
  return (
    <div className="p-20 md:h-screen flex md:flex-row flex-col justify-center items-center text-stone-400 md:p-5">
      <Image
        src="/empty-state-cat.png"
        width={175}
        height={175}
        alt="Image for nothing was found page"
        className="md:mr-4 md:ml-0 ml-12 mb-4 md:mb-0 left-10"
      />
      <div className="max-w-md text-lg md:text-2xl font-medium text-center">
        404: It seems our cats knocked this page off the shelf.
      </div>
    </div>
  );
}
