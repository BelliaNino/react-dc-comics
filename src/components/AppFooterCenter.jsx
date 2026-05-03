import LogoDC from "../assets/dc-logo-bg.png"


export default function AppFooterCenter({footerLinks}) {
    return (
        <section className="footer-middle">
                <div className="container">
                    <div className="row py-4">

                        {/*doppia iterazione con .map() */}
                        {footerLinks.map(footerLink => (

                            <div className="col-2" key={footerLink.title}>
                                <ul>
                                    <h3 className="title">{footerLink.title}</h3>

                                    {footerLink.voice.map(links => (
                                        <li key={links.nome}>{links.nome}</li>
                                    ))}
                                </ul>
                            </div>

                        ))

                        }


                    </div>
                    <img src={LogoDC} alt="" />
                </div>
            </section>
    )
}
