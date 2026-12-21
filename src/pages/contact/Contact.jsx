import { MdArrowForward, MdEmail, MdOpenInNew } from "react-icons/md";
import { FaGithub } from "react-icons/fa";

import "./Contact.css";

const contacts = [
    {
        title: "Email",
        action: "이메일 보내기",
        value: "yongpro0526@gmail.com",
        href: "mailto:yongpro0526@gmail.com",
        icon: <MdEmail />,
        external: false,
    },
    {
        title: "GitHub",
        action: "GitHub 프로필 보기",
        value: "github.com/yongpro0526",
        href: "https://github.com/yongpro0526",
        icon: <FaGithub />,
        external: true,
    },
];

function Contact() {
    return (
        <section className="contact">
            <h1>Contact</h1>

            <div className="contact-list">
                {contacts.map((contact) => (
                    <a
                        className="contact-item"
                        key={contact.title}
                        href={contact.href}
                        target={contact.external ? "_blank" : undefined}
                        rel={contact.external ? "noopener noreferrer" : undefined}
                    >
                        <span className="contact-icon" aria-hidden="true">
                            {contact.icon}
                        </span>
                        <h2>{contact.title}</h2>
                        <span className="contact-value">{contact.value}</span>
                        <span className="contact-action">
                            {contact.action}
                            {contact.external ? (
                                <MdOpenInNew aria-hidden="true" />
                            ) : (
                                <MdArrowForward aria-hidden="true" />
                            )}
                        </span>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Contact;
