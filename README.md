@ Summoner
## Description

Various utilities inspired by procServ, Terminado etc. THe name is derived from a legal synomym of a "Process Server"...a summoner; one who delivers a court summons. 
They are to provide remote console access through various means:
- classic telnet interface
+ over ssh
* through a web browser
* shellinabox
* xterm.js
* websockets

The architecture has shifted from a single procServ / console app:
- more than one app running as a subprocess under a single process manager
- web-based admin pages
+ can run on the same port on all hosts
+ connects to currently running procServers on the same host and serves them as well, acting as a relay

## Installation


## Usage
