import Image from "next/image";

export default function Home() {
  console.log('home page')
  console.log(Math.random())
  console.log(Date.now())
  console.log(new Date())
  console.log(crypto.randomUUID())
  console.log(crypto.getRandomValues(new Uint8Array(16)))
  return (
    <div>
      welocme to next js
    </div>
  );
}
