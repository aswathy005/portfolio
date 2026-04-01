import React from 'react'
import Card from './Card'
import './Projects.css'
import airbnp from "../components/airbnp.png"
import odin from "../components/odin.png"
import starbucks from "../components/starbucks.png"
import allensolly from "../components/allensolly.png"
import weblink from '../components/Weblink.jsx'


function Projects() {
    return (
        <div id='projects'>
            <h1>PROJECTS</h1>
            <div className="slider">

                {/* <Card title="odin" image={odin} link="https://aswathy005.github.io/odin-pjct/"/>
                <Card title="airbnp" image={airbnp} link="https://aswathy005.github.io/airbnp/"/>
                <Card title="starbucks" image={starbucks} link="https://aswathy005.github.io/starbucks/"/>

                <Card  title="allensolly" image={allensolly} link=" https://aswathy005.github.io/allensolly/"   /> */}



                <Card
                    title="odin"
                    image={odin}
                    link="https://aswathy005.github.io/odin-pjct/"
                />

                <Card
                    title="airbnp"
                    image={airbnp}
                    link="https://aswathy005.github.io/airbnp/"
                />

                <Card
                    title="starbucks"
                    image={starbucks}
                    link="https://aswathy005.github.io/starbucks/"
                />

                <Card
                    title="allensolly"
                    image={allensolly}
                    link="https://aswathy005.github.io/allensolly/"
                />


            </div>
        </div>
    )
}

export default Projects