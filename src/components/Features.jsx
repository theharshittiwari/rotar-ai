import FeatureCard from "./FeatureCard"

const features = [
  {
    icon: "🤖",
    title: "AI Chat Support",
    description: "Improve customer communication with AI."
  },

  {
    icon: "💬",
    title: "Live Chat",
    description: "Always accessible to your customers."
  },

  {
    icon: "📊",
    title: "Analytics",
    description: "Gain valuable insights from users."
  }
]

function Features() {
  return (
    <section className="features">
<h2>
  Deliver a high-quality
  <br />
  customer experience
</h2>
      <div className="feature-grid">

        {
         features.map((feature, index) => (
  <FeatureCard
    key={index}
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
  />
))
        }

      </div>
    </section>
  )
}

export default Features