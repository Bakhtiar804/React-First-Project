import './Form.css';


function Form() {
    return (
        <div className='form-parent'>
            <section className="contact-section" id="contact">
                <h2 className="contact-title">Contact Me</h2>
                <p className="contact-description">
                    Have a project in mind or just want to say hello? Feel free to reach out.
                </p>

                <form className="contact-form">
                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Your Email"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="Subject"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <textarea
                            rows="6"
                            placeholder="Your Message"
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="send-btn">
                        Send Message
                    </button>
                </form>
            </section>
        </div>
    )
}


export default Form