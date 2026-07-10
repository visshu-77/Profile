import "./Contact.css";

const Contact = () => {
    return (
        <div className="contact-container" id="contact">
            <div className="contact-title">
                <h2>Contact Me</h2>
            </div>

            <div className="contact-form">
                <form>
                    <div className="form-group-main">
                        <div className="form-group">
                            <br />
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <br />

                        <div className="form-group">
                            <br />
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    <br />
                    <div className="form-group-main">
                    <div className="form-group">
                        <br />
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <br />

                    <div className="form-group">
                        <br />
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            placeholder="Enter subject"
                        />
                    </div>
                    </div>

                    <br />

                    <div className="form-group-last">
                        <br />
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Enter your message"
                        ></textarea>
                    </div>

                    <br />

                    <button type="submit" className="btn btn-primary">
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;