class MusicPlayer {
    constructor(musicList) {
        this.musicList = musicList;
        this.index = 0;
        this.shuffle = false;
        this.played = [];//songs already played in the current shuffle round
    }
    getMusic() {
        return this.musicList[this.index];
    }
    next() {
        if(this.shuffle && this.musicList.length > 1) {
            if(!this.played.includes(this.index))
                this.played.push(this.index);//remember the current song
            if(this.played.length == this.musicList.length)
                this.played = [];//all songs played, start a new round with every song
            let remaining = [];
            for(let i = 0; i < this.musicList.length; i++)
                if(!this.played.includes(i) && i != this.index)
                    remaining.push(i);//songs not played yet, except the current one
            this.index = remaining[Math.floor(Math.random() * remaining.length)];
            this.played.push(this.index);
        }
        else if(this.index + 1 != this.musicList.length)
            this.index++;//next song
        else
            this.index = 0;//back to the first song
    }
    isLast() {
        if(this.shuffle)
            return this.musicList.every((music, i) => this.played.includes(i) || i == this.index);//no unplayed songs left in the round
        return this.index + 1 == this.musicList.length;
    }
    prev() {
        if(this.index != 0)
            this.index--;//previous song
        else//jump to the last song
            this.index = this.musicList.length - 1;
    }
}