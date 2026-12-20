const wonders = [
  {
    name: "Vịnh Hạ Long",
    image: "1-vinh-ha-long.jpg",
    description:
      "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
  },
  {
    name: "Hang Sơn Đoòng",
    image: "2-son-doong.jpg",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
  },
  {
    name: "Thác Bản Giốc",
    image: "3-thac-ban-gioc.jpg",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
  },
  {
    name: "Fansipan",
    image: "4-fansipan.jpg",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
  },
  {
    name: "Đồng bằng sông Cửu Long",
    image: "5-mekong.jpg",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
  },
  {
    name: "Động Phong Nha",
    image: "6-phong-nha.jpg",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
  },
];
wonders.forEach(({ name, image, description }, i) => {
  const card = document.createElement("article");
  card.className = "the";
  card.innerHTML = `<img src="images/${image}" alt="${name}"><h2>${i + 1}. ${name}</h2><p>${description}</p>`;
  document.querySelector(".luoi-ky-quan").append(card);
});
