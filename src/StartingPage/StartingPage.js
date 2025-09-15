import Hero3D from "./model";
import StartingHeader from "./StartingHeader";
const StartingPage = () => {
    return ( 
        <div>
            <StartingHeader/>
            <div className="starting-page-first">
            <Hero3D />
            <div style={{ height: "200vh" }}>
                <h1 style={{ color: "#fff", textAlign: "center", marginTop: "2rem" }}>
                Scroll down for more content
                </h1>
            </div>
            </div>

        </div>
    )
}
export default StartingPage;