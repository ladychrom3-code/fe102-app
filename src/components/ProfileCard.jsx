import "./ProfileCard.css";
export function ProfileCard({ name, role, isFeatured }) {
  return (
<div
  className={`profile-card${isFeatured ? " profile-card--featured" : ""}`}
>
      <h2>{name}</h2>
      <p>{role}</p>
      {isFeatured ? <span>Featured</span> : <span>Regular</span>}
    </div>
  );
}
