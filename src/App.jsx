import AppHeader from "./components/AppHeader"
import AppMain from "./components/AppMain"
import AppFooter from "./components/AppFooter"

//img footer
import Mobile from "./assets/buy-comics-digital-comics.png"
import Merch from "./assets/buy-comics-merchandise.png"
import Subs from "./assets/buy-comics-subscriptions.png"
import Stores from "./assets/buy-comics-shop-locator.png"
import Visa from "./assets/buy-dc-power-visa.svg"

//img social footer
import Facebook from "./assets/footer-facebook.png"
import X from "./assets/footer-twitter.png"
import YouTube from "./assets/footer-youtube.png"
import Pinterst from "./assets/footer-pinterest.png"
import Pointer from "./assets/footer-periscope.png"

//AppHeader
const links = [
    {
        link: "#",
        title: "Characters",
    },
    {
        link: "#",
        title: "Comics",
    },
    {
        link: "#",
        title: "Movies",
    },
    {
        link: "#",
        title: "TV",
    },
    {
        link: "#",
        title: "Games",
    },
    {
        link: "#",
        title: "Collectibles",
    },
    {
        link: "#",
        title: "Videos",
    },
    {
        link: "#",
        title: "Fans",
    },
    {
        link: "#",
        title: "News",
    },
    {
        link: "#",
        title: "Shop",
    },
]


//AppFooter
//merch
const merchandise = [
    {
        icon: Mobile,
        caption: "Digital Comics",
        title: "Digital Comics",
    },
    {
        icon: Merch,
        caption: "DC Merchandise",
        title: "DC Merchandise",
    },
    {
        icon: Subs,
        caption: "Subscriptions",
        title: "Subscriptions",
    },
    {
        icon: Stores,
        caption: "Comic Shop Locator",
        title: "Comic Shop Locator",
    },
    {
        icon: Visa,
        caption: "DC Power Visa",
        title: "DC Power Visa",
    },
]
//link footer
const footerLinks = [
    {
        title: "DC Comics",
        voice: [
            {
                link: "#",
                nome: "Characters"
            },
            {
                link: "#",
                nome: "Comics"
            },
            {
                link: "#",
                nome: "Movies"
            },
            {
                link: "#",
                nome: "TV"
            },
            {
                link: "#",
                nome: "Videos"
            },
            {
                link: "#",
                nome: "News"
            },
        ]
    },
    {
        title: "Shops",
        voice: [
            {
                link: "#",
                nome: "Shop DC"
            },
            {
                link: "#",
                nome: "Shop DC Collectible"
            },
        ]
    },
    {
        title: "DC",
        voice: [
            {
                link: "#",
                nome: "Terms Of Use"
            },
            {
                link: "#",
                nome: "Privacy Policy (New)"
            },
            {
                link: "#",
                nome: "Ad Choices"
            },
            {
                link: "#",
                nome: "Advertising"
            },
            {
                link: "#",
                nome: "Jobs"
            },
            {
                link: "#",
                nome: "Subscriptions"
            },
            {
                link: "#",
                nome: "Talent Workshops"
            },
            {
                link: "#",
                nome: "CPSC Certifications"
            },
            {
                link: "#",
                nome: "Ratings"
            },
            {
                link: "#",
                nome: "Shop Help"
            },
            {
                link: "#",
                nome: "Contact Us"
            },
        ]
    },
    {
        title: "Sites",
        voice: [
            {
                link: "#",
                nome: "DC"
            },
            {
                link: "#",
                nome: "MAD Magazine"
            },
            {
                link: "#",
                nome: "DC Kids"
            },
            {
                link: "#",
                nome: "DC Univers"
            },
            {
                link: "#",
                nome: "DC Power Visa"
            },
        ]
    },
]
//Social
const SN = [
    {
        link: "#",
        image: Facebook,
    },
    {
        link: "#",
        image: X,
    },
    {
        link: "#",
        image: YouTube,
    },
    {
        link: "#",
        image: Pinterst,
    },
    {
        link: "#",
        image: Pointer,
    },
]


function App() {
  

  return (
    <>
      <AppHeader links={links}/>
      <AppFooter merchandise={merchandise} footerLinks={footerLinks} SN={SN}/>
    </> 
  )
}

export default App
