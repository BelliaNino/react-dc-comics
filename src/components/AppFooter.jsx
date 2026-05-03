export default function AppFooter({SN}) {
    return (
        <section className="bottom-footer">
                <div className="container">

                    <div>
                        <button type="button" className="btn btn-primary rounded-0">SIGN-UP NOW!</button>
                    </div>

                    <div className="social">
                        <h3>FOLLOW US</h3>

                        {/*iterazione social icon*/}
                        {SN.map(social => (
                        <img key={social.image} src={social.image} alt="FB" />
                        ))}
                    </div>
                </div>
            </section>
    )
}
