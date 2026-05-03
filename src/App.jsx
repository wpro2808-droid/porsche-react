import React, { useState } from 'react'
import Header from "./components/Header";
import Banner from "./components/Banner";
import Car from './components/Car'
import Gallery from './components/Gallery';
import About from './components/About';
import Footer from './components/Footer';
import logo from "./assets/images/logo.svg"
import banner from "./assets/images/banner.png"
import gallery1 from "./assets/images/gal1.png"
import gallery2 from "./assets/images/gal2.png"
import gallery3 from "./assets/images/gal3.png"
import office from "./assets/images/gal4.png"
import porsche from "./assets/images/car.png"


const App = () => {
  const [list, setList] = useState([
    {
      id: 1,
      name: "HOME PAGE",
      url: "#",
    },
    {
      id: 2,
      name: "CATEGORY",
      url: "#",
    },
    {
      id: 3,
      name: "ABOUT US",
      url: "#",
    },
  ]);

  const [img, setImg] = useState({
    logo: logo,
    banner: banner,
    gallery: [gallery1, gallery2, gallery3],
    office: office,
    porsche: porsche,
  });

  const [footer, setFooter] = useState([
    {
      id: 1,
      name: "Instagram",
      url: "#",
    },
    {
      id: 2,
      name: "Facebook",
      url: "#",
    },
    {
      id: 3,
      name: "Telegram",
      url: "#",
    },
  ])

  const [title, setTitle] = useState({
    banner: 'PORSCE',
    car: 'PORSCHE 911 GT3 R5',
    gallery: 'GALLERY',
    about: 'ABOUT US',
    footer: [
      'CONTACT',
      'SOCIAL',
    ]
  });

  const [text, setText] = useState({
    car: [
      {
        id: 1,
        paragraph: 'The Porsche 911 GT3 R (or 911 GT3 R5) is a specialized race car designed for participation in various racing series, including GT championships and other international competitions.',
      },
      {
        id: 2,
        paragraph: 'It represents an enhanced version of the legendary Porsche 911, with a reinforced structure, improved aerodynamic characteristics, and a powerful engine to ensure maximum performance on the track.',
      },
    ],
    about: "Porsche is a German automotive company founded in 1931 by Ferdinand Porsche, an engineer who had previously worked on designing cars such as the Volkswagen Beetle. Today, Porsche is one of the most renowned and respected manufacturers of premium-class vehicles, specializing in sports cars, SUVs, and sedans, combining high performance, luxury, and innovative technologies in its models. The company's most iconic model is the Porsche 911, introduced in 1964. This car, with its rear-engine layout and unique design, quickly gained popularity and has since maintained its status, becoming a true icon of the automotive world. The development of the 911 was so successful that it set the brand's overall style and remains the foundation of Porsche to this day. Porsche has always been known for its technological achievements. The company’s engineers were among the first to use lightweight carbon materials, improve aerodynamics, and refine suspension systems, achieving exceptional handling and stability at high speeds. Porsche is also famous for its success in motorsport, where its modelsregularly place highly, including in prestigious races such as the 24 Hours of Le Mans.",

  })

  const [input, setInput] = useState([
    {
      id: 1,
      placeholder: "First Name",
    },
    {
      id: 2,
      placeholder: "Last Name",
    },
    {
      id: 3,
      placeholder: "Email address",
    },
  ])

  return <>
    <Header list={list} img={img} />
    <Banner title={title} img={img}/>
    <Car img={img} title={title} text={text} />
    <Gallery img={img} title={title} />
    <About img={img} title={title} text={text} />
    <Footer footer={footer} title={title} input={input} />  
     </>;
}
export default App