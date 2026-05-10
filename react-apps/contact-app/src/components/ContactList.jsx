import ContactItem from "./ContactItem";

function ContactList({ contacts, onDelete }) {
  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactItem onDelete={onDelete} key={contact.id} {...contact} />
      ))}
    </div>
  );
}

export default ContactList;
