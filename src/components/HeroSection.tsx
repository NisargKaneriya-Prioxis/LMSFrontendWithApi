import { Spotlight } from "./ui/Spotlight";

export default function HeroSection() {
    return (
        <>
        <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      />
        <div
        className="h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto md:py-0"
        >
           
            <div className="p-4 relative z-10 w-full text-center" >
                <h1
                className="mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400"
                >Welcome To Library Managment</h1>
                <p
                className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto"
                >Discover our comprehensive Library Management System and revolutionize the way you manage your library. Whether you're setting up a new library or looking to streamline existing operations, join us to unlock efficiency, organization, and complete control over your resources</p>
            </div>
            
            </div>
            </>
    );
    }

    