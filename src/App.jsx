
import Card from "./Components/Card";
import Clients from "./Components/Clients";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Newssettler from "./Components/Getdemo";
import Sitefootersection from "./Components/SiteFooterSection";
import Webinfo from "./Components/Webinfo";
import Getdemo from "./Components/Getdemo";


const App = () => {


 

  return (
    <>
      <Navbar />
      <Hero />
      <Clients />
      <Webinfo />

  

      <Sitefootersection 
 />

 <div className="p-6">
      {/* Heading + Paragraph */}
      <div className="mb-10 text-center">
        {/* Responsive Heading */}
        <h1 className="font-inter font-semibold text-[20px] sm:text-[22px] md:text-[25.06px] leading-[28px] sm:leading-[30px] md:leading-[30.63px]">
          Caring is the new marketing
        </h1>

        {/* Responsive Paragraph (3 lines, centered, max width) */}
      <p className="mt-4 mb-8 font-inter font-normal text-[12px] sm:text-[13px] md:text-[14px] leading-[20px] max-w-xl mx-auto text-center line-clamp-3">
  The Nextcent blog is the best place to read about the latest membership insights, 
  trends and more. See who's joining the community, read about how our community 
  are increasing their membership income and lots more.​
</p>
      </div>

      {/* Cards Row */}
      <div className="flex flex-wrap justify-center gap-12">
        <Card 
          src="./src/assets/images/image 18.png" 
          paragrhph="Creating Streamlined Safeguarding Processes with OneRen" 
        />
        <Card 
          src="./src/assets/images/image 19.png" 
          paragrhph="Simplifying Membership Management for Local Clubs" 
        />
        <Card 
          src="./src/assets/images/image 20.png" 
          paragrhph="Boosting Engagement with Easy Event Bookings" 
        />
      </div>
    </div>

        < Getdemo/>
        < Footer/>
    
    </>

    
  );
};

export default App;