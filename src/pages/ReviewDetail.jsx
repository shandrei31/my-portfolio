import { useParams } from "react-router-dom";


export default function ReviewDetail() {
const { id } = useParams();
const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
const review = reviews.find(r => r.id === Number(id));


if (!review) return <p>Review not found.</p>;


return (
<section>
<h2 className="text-2xl font-bold">{review.name}</h2>
<p className="mt-3">{review.comment}</p>
</section>
);
}