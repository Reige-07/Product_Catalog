import Image from "next/image";


import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

//'use client';

interface Sale{
  id: number
  title: string
  description: string
  price: number
  onSale: boolean
}

const magaz:Sale[] = [
  { id: 1, 
    title: "Пепси",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 40, 
    onSale: true
  },

  { id: 2, 
    title: "Огурчики",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 110, 
    onSale: false
  },

  { id: 3, 
    title: "Вазелин",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 36, 
    onSale: false
  },

  { id: 4, 
    title: "Верёвки",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 400, 
    onSale: true
  },

  { id: 5, 
    title: "Помидоры",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 120, 
    onSale: true
  },

  { id: 6, 
    title: "Апельсины",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 140, 
    onSale: true
  },

  { id: 7, 
    title: "Кирпич",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 1000, 
    onSale: false
  },

  { id: 8, 
    title: "Шлакоблок",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 1001, 
    onSale: false
  },

  { id: 9, 
    title: "АОРАЛОРАДОШ",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 120, 
    onSale: true
  },

  { id: 10, 
    title: "Мазь ра",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 30, 
    onSale: true
  },

  { id: 11, 
    title: "ПУПышка",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 1220, 
    onSale: false
  },

  { id: 12, 
    title: "Что-то",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 0, 
    onSale: true
  },

  { id: 13, 
    title: "COOL Помидоры",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 1212120, 
    onSale: true
  },

  { id: 14, 
    title: "Мандарины",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 160, 
    onSale: true
  },

  { id: 15, 
    title: "Шоколод 'Безграматнасть'",
    description: "бла бла бла, купи это, бла бла бла", 
    price: 100, 
    onSale: true
  },
]

export default function Home() {
  return (
    <div className="px-10 py-10 grid grid-cols-3 gap-4">
      {magaz.map((sale) => (
        <Card key={sale.id} className="w-80">
          <CardHeader>
            <CardTitle>{sale.title}</CardTitle>
            <CardDescription>{sale.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p>{sale.price}р</p>
          </CardContent>
          <CardFooter>
            <p>{sale.onSale ? "В продаже" : "Нет в продаже"}</p>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
