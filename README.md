*This project has been created as partof the 42 curriculum by thphilip, ugbrouar, maregnie, ttremel.*

# Ft_transcendence

## Description:

### Transcendence (aka Trans.):

**ft_transcendence** is a project macking part of the last level of the 42 curriculum, it's the biggest project in the common core and can be consider as the **final boss**.
The objectifs are to create, in teams of 4 or 5 students, a secured website with a account systeme, features and more, storing everything in a database, we are free to do whatever we want on our website, as long as we have enough modules set in the subject.
the project aim to teach team work on a big project, forcing good communication, tasks repartition and organisation.
Technically, it aim to teach dockers, database, frontend and backend and more depending on the modules we chose.

### Only loosers loose:

**Only loosers loose** is a very good name for our website. It's a simple **blackjack**, following the classic rules, you can bet whatever you want, you can double and split, the only thing we didn't implement is the insurance systeme.
We design a complete website, with a frontend, a backend, and a database, all that using a docker systeme. it contains a signup/login systeme, a almost complete blackjack where you can create or join a game and play, and a friends and in real time chat feature.



## Team Informations:
<!-- a verifier par les membre concerner -->

### Thomas PHILIPPE, Project Owner / Developer:

**Thomas** is the **project owner**, his objective is to direct the project, what we decide to do, what is consider finish, and chose when we get evaluate. But we choosed to do a democratie, everyone shared his ideas, and we voted for the best, we decided what is finish, we decided when we get evaluate.
Thomas presence is still usefull cause he is, like everyone, a developers, he was in charge of the frontend (all the html and css), he design the site, made all the pages and functionality, and help for the connection with the backend.

### Ugo BROUARD, Project Manager / Developer:

**Ugo**, the **manager**, had to do, like a human resources, all the tiresome but important organization of meetings and sessions, tracks the progress and blockers, and the most important, the team communication, he did his job pretty well.
On the developement side, he did the entire database, and the entire game part, he worked a lot with Thomas to connect it with the frontend.

### Téodoric TREMEL, Technical Leader / Developer:

**Téodoric**, aka téo, is the **techincal leader**, his job was to research, to find and to choose the tools we needed for the project, he finded the framework for the frontend and the backend, he also finded the database and the real time library (socket.io).
On the project, he developed the friends systeme, with everything with it like the in game invite, the possibility to block, and the chat in real time.
He also design the beautyfull coins of the blackjack.

### Mathis REGNIER LEROY, Developer:

**Mathis**, is a simple **developer**, he setup the docker and the docker-compose systeme, then he did tiresome things like searching and clipping the cards, he writed the texts like the Privacy Policy, or the blackjack rules, he did the traductions and finaly he help on some things in the backend.




## Instruction to start the project:
<!-- Ugo ou Téodoric -->

### 1. Prerequisites:

### 2. Start the project:

### 3. Connect to our Website:



## Features:

### Account (create and change)

When you connect to the website for the first time, you are automaticly redirected to the signup page, here you have to put your username, it can be seen by everyone and it will be use by other user to add you to their friend list, Next you have to put your email (you can put a fake one it will not be used), and finaly you have to put your password and confirm it, don't forget it cause it's the only way to connect to your account, and finaly click on `Sign up` to confirm the creation of your account.
Now if you leave or click on `Log out` on the profile page, you can reconnect at any moment, with your email and password, using the `Log in` section.
All of your information can be change on your profile page, your username and email have to be unique, when you create your account you start with 100 coins

### Blackjack (multyplayer game)

After you Signed up, you can access the blackjack, you can create your game or join the game of someone else, click on `Create` to access the personalisation, you can chose between private, witch means it need a password to join, and public, witch means it can be join by anyone, then you set the name, it has to be unique, if you chose private, you have to set the password, and finaly set the maximum number of player, then click on `Create` to start your game.
You can also click on `Join`, witch show all the game in play, select the one you want to join, if it has a padlock, it's private and it will ask you for the password, if it success you will join the game

---
Inside a game, if you create it you are the **Host**, the host start every round and can close the game, if he leave (or became spectator) the first that join became the host, if there is nobody the game it's closed.
If you join the game of someone or click on `spectator`, you become a spactator, you dont play, you can just see the game, but if there is room for a player you can click on `play` to become a guest, and you can play.

---
To play you have to wait for the host to start, when he does, you have 15 seconds to bet bu clicking on the coins of value, at the end of the timer, you bet is locked and you can play. if you have any question you have the rules or tutorial to help you.

---
you can invite any of your friend in a game, click on `invite` then chose the friend you want to invite, they will receive the invite on your chat with him, if he click on `join` he will automaticly arrive, even if it's private, it won't ask for the password.

### Friends and Chats (and other users profile)
<!-- Thomas -->



## Technical Stack:

### Dockers:
<!-- Mathis -->

### Frontend:
<!-- Thomas -->

### Backtend:
<!-- Ugo et Téodoric -->

### Database:
<!-- Ugo -->

### Realtime features (Socket.io and redis):
<!-- Téodoric -->



## Database Schema:
<!-- ugo -->

### Visual representation:

### Tables and Connections:

### Key Fields and Data Types:



## Modules

### Listing and Score

### Choices Justifications and Implementation ((+names))



## Project Management:
<!-- thomas et ugo -->

### Team Organization:

### Management and Communication Tools:



## Individual Contributions:
<!-- a verifier par les membre concerner -->

### Thomas PHILIPPE, Frontend

### Ugo BROUARD, Database / Backend / and more:

### Mathis REGNIER LEROY, Dockers / LAN / and more:

### Téodoric TREMEL, Dockers / Backend / and more:



## Resources:
<!-- tout le monde -->