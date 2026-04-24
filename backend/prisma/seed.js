const prisma = require("./client");

async function main() {
  const data = [
    {
      title: "Aurora Pro 无线降噪耳机",
      description: "40 小时续航，混合主动降噪，通勤与办公都安静。",
      price: 899,
      stock: 25,
    },
    {
      title: "FlowFit 智能运动手表",
      description: "全天候心率监测，100+ 运动模式，IP68 防水。",
      price: 699,
      stock: 32,
    },
    {
      title: "BrewMaster 胶囊咖啡机",
      description: "一键萃取，30 秒出杯，适合家庭和小型办公室。",
      price: 1299,
      stock: 10,
    },
    {
      title: "SoftCloud 记忆棉枕",
      description: "慢回弹支撑，透气亲肤，提升睡眠质量。",
      price: 239,
      stock: 54,
    },
  ];

  for (const item of data) {
    const exists = await prisma.product.findFirst({
      where: { title: item.title },
    });
    if (!exists) {
      await prisma.product.create({ data: item });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed finished.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
