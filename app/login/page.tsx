import Login from '@/components/main/Login'

export default function LoginPage() {
  return (
    <div className="relative h-screen w-full">
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/space.mp4" type="video/mp4" />
      </video>

      <div className="relative z-1">
        <Login />
      </div>
    </div>
  )
}