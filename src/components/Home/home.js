import About from "../About/about";
import Contact from "../Contact/contact";
import Footer from "../Footer/footer";
import Hero from "../Hero/hero";
import StatsSection from "../Stats/stats";
import VisionSection from "../Vision/vision";

function Home(){
    return(
        <div>
            <Hero/>
            <About/>
            <VisionSection/>
            <StatsSection/>
            <Contact/>
            <Footer/>
        </div>
    )
}
export default Home;