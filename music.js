class Music {
    constructor(title, singer, img, file) {
        this.title = title;
        this.singer = singer;
        this.img = img;
        this.file = file;
    }
    getName() {
        return this.title;
    }
    getSinger(){
        return this.singer;
    }
}
const musicList = [
    new Music("Bir Sebebi Var", "Ebru Gündeş", "1.jpg", "1.mp3"),
    new Music("Aşinayım", "Ceren Gündoğdu", "2.jpg", "2.mp3"),
    new Music("Cruel Summer", "Taylor Swift", "3.jpg", "3.mp3"),
    new Music("Heartbreak In The Making", "Dagny", "4.jpg", "4.mp3"),
    new Music("Heavy", "Resa Saffa Park", "5.jpg", "5.mp3")
];

