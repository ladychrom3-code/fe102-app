import { useState } from 'react';
import { ProfileCard } from "./components/ProfileCard";
import { CardGrid } from './components/CardGrid';
import { WelcomeCard } from './components/WelcomeCard';
import { FooterNote } from './components/FooterNote';
import { ProductList } from './ProductList';
import { FeedbackForm } from './components/FeedbackForm';
import { RsvpForm } from './components/RsvpForm';
import { RsvpList } from './components/RsvpList';
const name = 'Nicole';
const score = 7;
const bonus = 3;

function getGreeting() {
  return 'Welcome back, Nicole!';
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You have {count} likes</p>
      <button onClick={() => { setCount(prev => prev + 1); setCount(prev => prev + 1); setCount(prev => prev + 1); }}> Add like </button>
    </div>
  );
}
function CityProfile() {
  const [profile, setProfile] = useState({
    name: 'Nicole',
    city: 'Seattle',
  });
  return (
    <div>
      <p>{profile.name}</p>
      <p>{profile.city}</p>
      <button onClick={() => setProfile(prev => ({ ...prev, city: 'Portland' }))}>
        Move to Portland
      </button>
    </div>
  );
}
function ShoppingList() {
  const [items, setItems] = useState([
    'Apples',
    'Bananas',
  ]);
  return (
    <div>
      <ul>
        {items.map((item) => (
          <li key={item}>
            {item}
            <button onClick={() => setItems(prev => prev.filter(i => i !== item))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => setItems(prev => [...prev, 'Oranges'])}>
        Add item
      </button>
    </div>
  );
}
export default function App() {
  const [submissions, setSubmissions] = useState([]);
  const [rsvps, setRsvps] = useState([]);
  function handleAddSubmission(newSubmission) {
  setSubmissions(prev => [...prev, newSubmission]);
}
function handleAddRsvp(newRsvp) {
setRsvps(prev => [...prev, newRsvp]);
}
  const profiles = [
  { id: 1, name: "Alex", role: "Lead Designer", isFeatured: false },
  { id: 2, name: "Sam", role: "Engineer", isFeatured: true },
  { id: 3, name: "Jo", role: "PM", isFeatured: false },
  { id: 4, name: "Taylor", role: "Data Scientist", isFeatured: false },
];
const products = [
  {
    id: 'p1',
    name: 'Wireless Mouse',
    price: 29.99,
    category: 'Accessories',
    inStock: true,
    featured: true,
  },
  {
    id: 'p2',
    name: 'Mechanical Keyboard',
    price: 89.0,
    category: 'Accessories',
    inStock: false,
    featured: false,
  },
  {
    id: 'p3',
    name: '27" 4K Monitor',
    price: 329.99,
    category: 'Displays',
    inStock: true,
    featured: true,
  },
  {
    id: 'p4',
    name: 'USB-C Dock',
    price: 119.5,
    category: 'Accessories',
    inStock: true,
    featured: false,
  },
];
  return (
    <div>
      <Counter />
      <CityProfile />
      <ShoppingList />
      <h1>Feedback Dashboard</h1>
<FeedbackForm onAddSubmission={handleAddSubmission} submissions={submissions} />
<RsvpForm onAddRsvp={handleAddRsvp} />
<RsvpList rsvps={rsvps} />
      <p>{name} is {2026 - 1988} years old and scored {score + bonus} points. {getGreeting()}</p>
      <WelcomeCard />
      <FooterNote />
      <CardGrid>
  {profiles.map((profile) => (
    <ProfileCard
      key={profile.id}
      name={profile.name}
      role={profile.role}
      isFeatured={profile.isFeatured}
    />
  ))}
</CardGrid>
<ProductList products={products} />
</div>
  );
}