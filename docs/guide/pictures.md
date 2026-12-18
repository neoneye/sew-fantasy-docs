---
description: "Generated pictures: send views of the dressed mannequin to an image model through OpenRouter and get a picture of somebody wearing the outfit."
---

# Generated pictures

**Finished → Picture** makes a picture of somebody wearing what the mannequin wears. It sends one to eight views of the
mannequin, what the outfit is made of, and a scene in your own words to an image model at
[OpenRouter](https://openrouter.ai), and shows what comes back.

The tab is only there when the page is served by a small Flask server on your own machine. The page on the web has no server
and sends nothing.

## Setting it up

You need a copy of [the code](https://github.com/neoneye/sew-fantasy), Python 3.11 or later, and your own
[OpenRouter key](https://openrouter.ai/settings/keys). There you can also give the key a spending limit.

1. Put your key in a file named `.env`. It is not in git, and the key never reaches the browser.

    ```bash
    cp .env.example .env
    ```

2. Install what the server needs, once:

    ```bash
    python3 -m venv .venv
    .venv/bin/pip install -r server/requirements.txt
    ```

3. Start it, and open <http://127.0.0.1:5050>:

    ```bash
    .venv/bin/python server/app.py
    ```

    It starts again by itself when its own code changes, as after `git pull`. One started before that was so has to be
    stopped and started again by hand: the page says so when it needs something the server does not yet know.

## What it costs

The page says what the picture will cost before it is made. The models with a fixed price come first, and the cheapest is
chosen when the page opens:

| Model | With two views, in December 2026 |
|---|---|
| Flux 3 Image Klein | 0.9 cents |
| Seedream 5.0 Flash | 1.8 cents |
| Qwen Image 2.1 Turbo | 1.8 cents |
| Krea K3 Edit | 7 cents, of which 2 for each view |
| Nano Banana and the GPT image models | paid by the token: about 4 to 13 cents, sometimes more |

Prices and the shapes a model can make are looked up at OpenRouter. The fixed-price models are asked for pictures of 1K, the
size the price is for. A failed call is not tried again by itself. To start with another model, set `OPENROUTER_MODEL` in
`.env`.

The shape *As on the screen* is, of the shapes the model makes, the one nearest the 3D view's. With it, and the view as on
the screen sent, the picture is framed as that view is: as near or as far, cut off where it is cut off, whatever the scene
says. With any other shape the picture shows the whole figure, even when the view as on the screen shows less of it: sent
first, its crop was copied, and the boots were cut off below the knee.

## Good to know

- **Back and front.** The model is told which view is the camera's (the view as on the screen if it is sent, which then comes first, as picture 1, else the front)
  and that the front of the outfit is as the front views show it and its back as the back view does, never the back's cloth
  on the front: a catsuit with other cloths on the back came back with them on the front. If it still mixes them, leave
  out the back view.
- **One side and the other.** The outfit is said to be cut alike on both sides, or how it is not: a leg that ends
  higher, a sleeve much shorter, a sleeve or pocket on one side only, the wearer's left and right named; and a cloth on one
  side only is said with its side. The model is then told to keep it so and not make it symmetric: a one-legged catsuit
  came back with two long legs.
- **The whole figure** is asked for, from the top of the head to the soles of the shoes with a little floor below them,
  unless the scene asks for a closer view (a close-up, a portrait, head and shoulders, from the waist up): boots came back
  cut off at the bottom edge. It is said in the prompt's first line, *full length, from head to toe*, and again with the scene.
- **The pose** is that of the camera's view, said in words too: the angles of the arms, the bend of the elbows and the
  wrists, the hands, the head and how wide the legs stand, not a standard standing pose. The views are cut close round the
  figure, so the pose shows clearly.
- **Woman or man.** The model is told who to show: as the mannequin (Woman or Man under Model), a woman, a man, a person
  who is neither, or nothing, which leaves it to the model.
- **The body is kept.** Image models tend to make every body slimmer: a plus-size mannequin came back as a slender
  fashion model, in the right clothes. So the model is told the figure's measurements (height, the girths of bust or chest,
  waist, hips, thigh and neck, the shoulders and the inside leg) and its build in words (petite or tall, slim, average,
  full-figured or plus-size, muscular, an hourglass or fuller at the hips), shown under **Told about the body**, and told to
  keep the body at its size: not slimmer and not heavier, with the same waist, limbs, face and neck. What the models slim
  most is said for the body in words: for a full figure a full, soft neck, a soft jaw and a full or double chin and a thick
  waist that is no carved hourglass, for a heavy one a neck about as wide as the face and thighs that touch from the crotch
  down, and for every other figure that the thighs nearly touch at mid-thigh, as the mannequin's do, with how far apart
  they are. The prompt ends by asking the model to check the body against the mannequin once more and to make fuller
  whatever came out slimmer. The build and the clothing size the figure would buy come first of all, in the line that says
  who to show (*a woman, plus-size, about EU size 58 (US 28W)*), and the body comes before the outfit: a model knows what a
  size 58 looks like better than a girth in centimetres. And **Studio photo** asks for an unretouched photograph, not a fashion photograph, which
  called up a slim fashion model. A model may still not quite do it. The mannequin is the fit preview; a generated picture shows the style and the cloth.
- **The colour of the skin is said.** When the mannequin's finish is a flesh tone (Fair, Tan, Brown, Deep brown, or a
  colour of your own near them), the line that says who to show names it too: *a woman, slim, about EU size 38 (US 8),
  with deep brown skin*. The views alone did not carry it: the prompt tells the model to leave out the mannequin's own
  material, and a deep brown mannequin came back as a fair-skinned person in three pictures out of three; with these
  words, brown in three out of three (Seedream 5.0 Flash). Nothing is said for matt ivory, white, grey, black or a metal:
  no skin is meant by those, and the model chooses.
- **The colours are kept.** Each cloth's colour is given in words as well as its code ("dark green (#3f6b4f)"), and so is
  the hair's, and the model is told that the colours and prints in the views are the true ones. A garment's name says the
  cloth and colour it was designed in, such as *Peach satin bridesmaid dress*: once its main cloth is changed, those words are
  left out of what the model is told (*Bridesmaid dress*), as a model told "peach satin" made it peach whatever the views showed.
- **The hair is shown on its own.** A hood worn up, a hat or a high collar hides the hair in the views of the figure, and the
  model then has to guess it. The view **Head, from four sides**, on by default, is one picture of the head from the front,
  its left side, the back and its right side, taken without the garment and the hat, so the hairstyle, its length and its
  colour can be seen, with the makeup and the earrings. The model is told what it is: a guide to the hair, not a picture of
  four heads, with the outfit and any hood or hat still worn over it as the other views show.
- **The views sent at first** are the front, the front turned a little, the head from four sides, and the upper and the
  lower part of the outfit without the body: these together kept the cloths, the cut, the pose and the body best. The back
  is left out, as a model shown it sometimes put the back's cloths on the front; the parts without the body show the back.
- **The outfit without the body.** The views **Upper part, without the body** and **Lower part, without the body** show the outfit alone on a transparent background, its front and its back side by side: the upper part down to a
  little below the waist, with the sleeves, cuffs and gloves whole however the arms hang or fold, and the lower part from a little above the
  waist. With nobody in it the cut and the cloth of each piece can be seen where the arms, the hair or the pose hide them. For
  an outfit with nothing in one part, such as jeans alone, that view is not sent. The model is told to take the cut and the
  cloth from them, and not to make a picture of an empty garment.
- **The backdrop is kept.** The scene **Studio photo** asks for the backdrop seen behind the mannequin, as chosen under
  **Studio**; the other scenes put the person somewhere else.
- **The face is invented.** The model is told to make an adult who resembles no real person.
- **Nothing is left bare.** Where an outfit leaves the breasts or the lower body bare, as jeans without a top do, the model is
  told to add a plain white top or underwear.
- **Pictures are kept** in `server/pictures/`, with the text the model was given and what each cost.
- **Your choices are kept** in the browser: the views, the person, the scene, the model and the shape.
- **Only for your own machine.** The server listens on this machine only and takes requests only from its own page. It is not
  made to be put on the web: it has no accounts, and anyone who could reach it could spend your credit.

How it is built is under [The local server](../develop/server.md).
