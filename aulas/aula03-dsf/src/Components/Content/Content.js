import React from "react";
import News from "../../Data/News";
import "./Content.css";

function Content() {
    return (
        <main>
            <section className="newsCard">
                <h2>News</h2>
                {News.map((news, index) => <article key={index}>
                    <h3>{news.title}</h3>
                    <p>{news.description}</p>
                </article>)}
            </section>

            <section className="newsCard">
                <h2>Finance</h2>
                <article>
                    <h3>Article 1</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </article>

                <article>
                    <h3>Article 2</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </article>
            </section>

            <section className="newsCard">
                <h2>Weather</h2>
                <article>
                    <h3>Article 1</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </article>

                <article>
                    <h3>Article 2</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </article>
            </section>
        </main>
    )
}

export default Content;