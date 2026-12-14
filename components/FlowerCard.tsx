import { Flowers } from "@/flowers";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
interface FlowerCardProps {
    name: string;
    color: string;
    price: number;
    image: string;

}



const FlowerCard = ({ name, color, price, image }: FlowerCardProps) => {
    return (
        <div>
            {

                <Card>
                    <CardHeader>
                        <CardTitle >
                            <h2 className="font-bold text-xl">{name}</h2>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Image
                            src={image}
                            alt={name}
                            width={100}
                            height={100}
                            className="h-60 w-60 rounded-sm flex mx-auto my-4"
                        />
                        
                        <div className="flex justify-between">
                            <p>{color}</p>
                            <p className="text-green-700">${price}</p>
                        </div>
                    </CardContent>
                </Card>

            }
        </div>
    )
}

export default FlowerCard
