import React from "react";
import Header from "./Header/Header";
import NavLink from "./NavLink/NavLink";
import Content from "./Content/Content";
import Footer from "./Footer/Footer";

function App() {
    return (
        <>
            <Header title="News Page"/>
            <NavLink topics={["News", "Finance", "Weather"]}/>
            <Content />
            <Footer />
        </>
    );
}

export default App;