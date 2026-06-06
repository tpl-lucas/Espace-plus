import Register from '@/components/main/Register'

export default function RegisterPage() {
  return (
    <div className="relative h-screen w-full">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/space.mp4" type="video/mp4" />
      </video>

      <div className="relative z-10">
        <Register />
      </div>
    </div>
  )
}
