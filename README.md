# ICO size inventory

A single icon file can hold several sizes. This command prints them in directory order and checks whether each image fits inside the file. It reads the directory without decoding the pictures.

With Node 18 or later, run the tests and inspect an export.

```sh
npm test
node index.js Photo.ico
```

The icon from the lake photo in the tutorial produced this output.

```text
16x16, 32x32, 48x48, 64x64, 128x128, 256x256
```

A zero width or height byte means 256 pixels. A truncated entry returns a nonzero exit code. A valid range alone cannot tell you whether the picture looks good at 16 pixels.

## Make a sample icon

Try it here: [Image converter](https://toolster.net/image_converter). Choose a photo, select ICO and save the icon. Run the command on that file before choosing which sizes to keep.

![Converting the lake photo](example.png)

[Quick tutorial](https://youtu.be/k3qGqxqZagY) · [Conversion guide](https://webtoolmanuals.wordpress.com/?p=56)

[Русская версия](https://ru.toolster.net/image_converter) · [Инструкция](https://youtu.be/OXgiMY65LPw) · [Versión en español](https://es.toolster.net/image_converter) · [Tutorial rápido](https://youtu.be/vG11LPiX5L0)
