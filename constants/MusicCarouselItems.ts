type Album = {
  id: string;
  image: any;
  title: string;
  description: string;
};

const DATA: Album[] = [
  {
    id: "1",
    image: require("@/assets/images/image7.jpeg"),
    title: "Sajanka - Sun is coming",
    description: "Phonk - Work Playlist Song.",
  },
  {
    id: "2",
    image: require("@/assets/images/image9.jpeg"),
    title: "NEXT !",
    description: "Phonk - Work Playlist Song.",
  },
  {
    id: "3",
    image: require("@/assets/images/image6.jpeg"),
    title: "Chidori",
    description: "Phonk - Work Playlist Song.",
  },
  {
    id: "4",
    image: require("@/assets/images/image5.jpeg"),
    title: "After hours",
    description: "Chill - Vibe Playlist Song.",
  },
];

export { Album, DATA };
