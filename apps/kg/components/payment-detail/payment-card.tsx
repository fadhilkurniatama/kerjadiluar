import Image from 'next/image';

export default function PaymentCard({
  title,
  img,
}: {
  title: string;
  img: string;
}) {
  return (
    <div className="flex items-center p-6 gap-6 border rounded-lg cursor-pointer">
      <Image src={img} alt="icon" width={40} height={40} />
      <p className="text-md">{title}</p>
    </div>
  );
}
