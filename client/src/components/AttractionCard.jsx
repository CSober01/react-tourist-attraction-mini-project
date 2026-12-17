
import { useState } from "react";

function AttractionCard({ attraction, onTagClick }) {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(attraction.url);
            setIsCopied(true);

            setTimeout(() => {
                setIsCopied(false);
            }, 2000);
        } catch (error) {
            console.error("Failed to copy link:", error);
        }
    };

    const description =
        attraction.description.length > 100
            ? `${attraction.description.slice(0, 97)}...`
            : attraction.description;

    return (
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
            {/* Main Image */}
            <img
                src={attraction.photos[0]}
                alt={attraction.title}
                className="h-48 w-full rounded-2xl object-cover md:w-[32%]"
            />

            {/* Attraction Details */}
            <div className="min-w-0 flex-1">
                <h2 className="mb-1 text-lg font-bold text-gray-800">
                    <a
                        href={attraction.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-500"
                    >
                        {attraction.title}
                    </a>
                </h2>

                <p className="mb-1 text-sm text-gray-500">
                    {description}
                </p>

                <a
                    href={attraction.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                >
                    อ่านต่อ
                </a>

                {/* Categories */}
                <div className="my-2 flex flex-wrap gap-2 text-sm text-gray-600">
                    <span>หมวด</span>

                    {attraction.tags.map((tag) => (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => onTagClick?.(tag)}
                            className="underline hover:text-blue-500"
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Small Images */}
                <div className="grid max-w-[250px] grid-cols-3 gap-4">
                    {attraction.photos.slice(1, 4).map((photo, index) => (
                        <img
                            key={index}
                            src={photo}
                            alt={`${attraction.title} ${index + 1}`}
                            className="h-16 w-full rounded-lg object-cover"
                        />
                    ))}
                </div>
            </div>

            {/* Copy Link Button */}
            <div className="flex justify-center md:w-12">
                <button
                    type="button"
                    onClick={handleCopyLink}
                    title="Copy link"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-500 text-xl text-sky-600 hover:bg-sky-50"
                >
                    {isCopied ? "✓" : "🔗"}
                </button>
            </div>
        </div>
    );
}

export default AttractionCard;
