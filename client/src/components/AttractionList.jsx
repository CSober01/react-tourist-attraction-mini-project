
import AttractionCard from "./AttractionCard";

function AttractionList({ attractions, onTagClick }) {
    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4">
            {attractions.map((attraction) => (
                <AttractionCard
                    key={attraction.eid}
                    attraction={attraction}
                    onTagClick={onTagClick}
                />
            ))}
        </div>
    );
}

export default AttractionList;
