import { Link } from 'react-router-dom';

function Card({ title, description, image, link }) {
    return (
        <div className="cardhome bg-white shadow-lg max-w-sm overflow-hidden p-5 rounded-xl flex flex-col">
            <img className="w-full h-24 object-contain" src={image} alt={title} />
            <div className="px-6 py-4 flex-1">
                <div className="font-bold text-xl mb-2">{title}</div>
                <p className="text-gray-700 text-base">{description}</p>
            </div>

            {/* Button at bottom */}
            <div className="px-6 pb-4">
                <Link
                    to={link}
                    className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow transition"
                >
                    Browse
                    <span className="ml-2">→</span>
                </Link>
            </div>
        </div>
    );
}

export default Card;
