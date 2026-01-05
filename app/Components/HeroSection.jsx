import Link from "next/link"

const HeroSection = async () => {

    // function delay(ms = 5000) {
    //     return new Promise((resolve) => setTimeout(resolve, ms));
    // }
    // await delay(15000)

    return (
        <div className="h-bg min-h-screen max-sm:pt-14 lg:pt-40">
            <div className="lg:grid grid-cols-3 items-center justify-center gap-8 w-full  max-w-5xl mx-auto px-4 py-3 ">
                <div className="col-span-2 max-sm:text-center">
                    <p className="max-sm:text-5xl text-7xl font-bold raleway-600 text-black">FaceBook <span className="playwrite-no-400">500</span></p>
                    <p className=" max-sm:text-4xl text-7xl raleway-300 mt-3 text-black">Star For Page</p>
                    <p className=" mt-4 text-gray-500 text-lg text-black">How to Buy Facebook Star BD by Free in Bangladesh
                        <br />
                       
                    </p>
                    
                    
                    <div className="max-sm:mt-8 mt-12">
                        <Link href="/login" className="raleway-400 font-bold max-sm:py-3 max-sm:px-8 py-4 px-12 bg-linear-to-r/srgb from-blue-600 to-blue-400 text-white
                        hover:bg-linear-to-r/srgb hover:from-white hover:to-white hover:text-blue-500 cursor-pointer
                        overflow-hidden hover:border-2 hover:border-blue-500
                        ">
                            GET FB STAR
                        </Link>
                    </div>
                </div>
                <img src="/02.jpg" alt="" className="col-span-1 w-full h-auto max-sm:mt-6"/>
            </div>
        </div>
    )
}

export default HeroSection
