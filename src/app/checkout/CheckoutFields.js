import { useId } from "react";
import Icon from "./Icon";
import styles from "./checkout.module.css";

export const payments = [
  { name: "UPI", description: "Use your preferred UPI app", icon: "phone" },
  { name: "Credit or debit card", description: "Visa, Mastercard and more", icon: "card" },
  { name: "Cash on delivery", description: "Pay when you receive your order", icon: "cash" },
];

const fields = {
  name: { label: "Full name", autoComplete: "name" },
  phone: { label: "Mobile number", type: "tel", digits: 10, autoComplete: "tel-national", placeholder: "10-digit mobile number" },
  email: { label: "Email address", type: "email", autoComplete: "email", placeholder: "you@example.com", wide: true },
  house: { label: "House number or building", autoComplete: "address-line1", wide: true },
  road: { label: "Street, area and city", autoComplete: "address-line2", wide: true },
  landmark: { label: "Landmark", autoComplete: "off" },
  pincode: { label: "PIN code", digits: 6, autoComplete: "postal-code", placeholder: "6-digit PIN code" },
};

function Field({ name, value, onChange, optional, error }) {
  const { label, type = "text", autoComplete, digits, placeholder, wide } = fields[name];
  const errorId = useId();

  function handleChange(event) {
    let next = event.target.value;
    if (digits) {
      next = next.replace(/\D/g, "");
      if (name === "phone" && /^91\d{10}$/.test(next)) next = next.slice(2);
      next = next.slice(0, digits);
    }
    onChange(name, next);
  }

  return (
    <label className={styles.field} data-wide={wide}>
      <span>{label}{optional && <small> (optional)</small>}</span>
      <span className={styles.input}>
        {name === "phone" && <span>+91</span>}
        <input type={type} name={name} value={value} autoComplete={autoComplete}
          inputMode={digits ? "numeric" : undefined} required={!optional}
          aria-invalid={!!error} aria-describedby={error ? errorId : undefined}
          placeholder={placeholder} onChange={handleChange} />
      </span>
      {error && <span id={errorId} role="alert" className={styles.error}>{error}</span>}
    </label>
  );
}

export function validateField(name, value, optional) {
  const text = value.trim();
  if (!text && optional) return;
  if (name === "phone" && !/^\d{10}$/.test(text)) return "Enter a 10-digit mobile number.";
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return "Enter a valid email address.";
  if (name === "pincode" && !/^\d{6}$/.test(text)) return "Enter a 6-digit PIN code.";
  if (!text) return "Please fill in this field.";
}

export function ContactFields({ mode, onModeChange, contact, onChange, error }) {
  return (
    <>
      <div className={styles.modes} role="group" aria-label="Contact method">
        {["phone", "email"].map((method) => (
          <button key={method} type="button" aria-pressed={mode === method}
            onClick={() => onModeChange(method)}>
            <Icon name={method} />{method === "phone" ? "Phone" : "Email"}
          </button>
        ))}
      </div>
      <Field key={mode} name={mode} value={contact} onChange={onChange} error={error} />
    </>
  );
}

export function AddressFields({ address, onChange, errors }) {
  return (
    <>
      <div className={styles.fields}>
        {Object.keys(fields).map((name) => (
          <Field key={name} name={name} value={address[name]} onChange={onChange}
            optional={name === "landmark" || name === "email"} error={errors[name]} />
        ))}
      </div>
      <fieldset className={styles.labels}>
        <legend>Address type</legend>
        {["Home", "Work", "Friends & family", "Other"].map((label) => (
          <button key={label} type="button" aria-pressed={address.label === label}
            onClick={() => onChange("label", label)}>{label}</button>
        ))}
      </fieldset>
    </>
  );
}

export function PaymentFields({ payment, onChange }) {
  return (
    <fieldset className={styles.payments}>
      <legend className="sr-only">Payment method</legend>
      {payments.map(({ name, icon, description }) => (
        <label key={name}>
          <Icon name={icon} size={24} />
          <span><strong>{name}</strong><small>{description}</small></span>
          <input type="radio" name="payment" value={name} checked={payment === name}
            onChange={() => onChange(name)} />
        </label>
      ))}
    </fieldset>
  );
}

export function deliveryAddress(address) {
  return [address.house, address.road, address.landmark, address.pincode].filter(Boolean).join(", ");
}

export function Review({ address, payment, goTo }) {
  return (
    <div className={styles.review}>
      <section>
        <Icon name="pin" size={22} />
        <div>
          <h3>Delivery · {address.label}</h3>
          <strong>{address.name}</strong>
          <p>{deliveryAddress(address)}</p>
          <p>+91 {address.phone}</p>
          {address.email && <p>{address.email}</p>}
        </div>
        <button type="button" className={styles.edit} onClick={() => goTo(1)}>Edit address</button>
      </section>
      <section>
        <Icon name={payments.find(({ name }) => name === payment).icon} size={22} />
        <div><h3>Payment method</h3><p>{payment}</p></div>
        <button type="button" className={styles.edit} onClick={() => goTo(2)}>Change</button>
      </section>
    </div>
  );
}
