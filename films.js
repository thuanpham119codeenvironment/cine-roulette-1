const seed=`The Friends of Eddie Coyle|1973|Peter Yates
The Killing of a Sacred Deer|2017|Yorgos Lanthimos
Triangle of Sadness|2022|Ruben Östlund
Maestro|2023|Bradley Cooper
Poor Things|2023|Yorgos Lanthimos
Perfect Days|2023|Wim Wenders
Tokyo Story|1953|Yasujirō Ozu
Michael Clayton|2007|Tony Gilroy
Scent of a Woman|1992|Martin Brest
Aftersun|2022|Charlotte Wells
Paris, Texas|1984|Wim Wenders
The Good, the Bad and the Ugly|1966|Sergio Leone
Network|1976|Sidney Lumet
All the President's Men|1976|Alan J. Pakula
The Deer Hunter|1978|Michael Cimino
Kramer vs. Kramer|1979|Robert Benton
Apocalypse Now|1979|Francis Ford Coppola
...And Justice for All|1979|Norman Jewison
Raging Bull|1980|Martin Scorsese
Dog Day Afternoon|1975|Sidney Lumet
Broadway Danny Rose|1984|Woody Allen
The Last Emperor|1987|Bernardo Bertolucci
Rain Man|1988|Barry Levinson
Dances with Wolves|1990|Kevin Costner
Reversal of Fortune|1990|Barbet Schroeder
Goodfellas|1990|Martin Scorsese
Awakenings|1990|Penny Marshall
Cape Fear|1991|Martin Scorsese
Bugsy|1991|Barry Levinson
Unforgiven|1992|Clint Eastwood
A Few Good Men|1992|Rob Reiner
The Remains of the Day|1993|James Ivory
Dead Man Walking|1995|Tim Robbins
Leaving Las Vegas|1995|Mike Figgis
The English Patient|1996|Anthony Minghella
Jerry Maguire|1996|Cameron Crowe
Roman Holiday|1953|William Wyler
As Good as It Gets|1997|James L. Brooks
The Thin Red Line|1998|Terrence Malick
Life Is Beautiful|1997|Roberto Benigni
American History X|1998|Tony Kaye
The Insider|1999|Michael Mann
Erin Brockovich|2000|Steven Soderbergh
I Am Sam|2001|Jessie Nelson
Gangs of New York|2002|Martin Scorsese
The Quiet American|2002|Phillip Noyce
Road to Perdition|2002|Sam Mendes
Mystic River|2003|Clint Eastwood
Million Dollar Baby|2004|Clint Eastwood
Collateral|2004|Michael Mann
Fatherland|1994|Christopher Menaul
Ida|2013|Paweł Pawlikowski
Cold War|2018|Paweł Pawlikowski
Brazil|1985|Terry Gilliam
The Night of the Hunter|1955|Charles Laughton
Alice|1988|Jan Švankmajer
A Woman Under the Influence|1974|John Cassavetes
The White Ribbon|2009|Michael Haneke
Merry Christmas, Mr. Lawrence|1983|Nagisa Ōshima
In Bruges|2008|Martin McDonagh
Solaris|1972|Andrei Tarkovsky
Woman in the Dunes|1964|Hiroshi Teshigahara
A Clockwork Orange|1971|Stanley Kubrick
Singin' in the Rain|1952|Gene Kelly & Stanley Donen
Gone with the Wind|1939|Victor Fleming
Casablanca|1942|Michael Curtiz
The Count of Monte Cristo|1934|Rowland V. Lee
The Tree of Life|2011|Terrence Malick
Portrait of a Lady on Fire|2019|Céline Sciamma
The Quince Tree Sun|1992|Víctor Erice
Taste of Cherry|1997|Abbas Kiarostami
Millennium Mambo|2001|Hou Hsiao-hsien
Ghost World|2001|Terry Zwigoff
A Serious Man|2009|Joel Coen & Ethan Coen
Flowers of Shanghai|1998|Hou Hsiao-hsien
Happy Together|1997|Wong Kar-wai
All About Eve|1950|Joseph L. Mankiewicz
Army of Shadows|1969|Jean-Pierre Melville
Raiders of the Lost Ark|1981|Steven Spielberg
One Way or Another|1977|Sara Gómez
The Seventh Seal|1957|Ingmar Bergman
Trouble in Paradise|1932|Ernst Lubitsch
Notorious|1946|Alfred Hitchcock
It's a Wonderful Life|1946|Frank Capra
Lawrence of Arabia|1962|David Lean
Only Angels Have Wings|1939|Howard Hawks
Nashville|1975|Robert Altman
Don't Look Now|1973|Nicolas Roeg
Once Upon a Time in the West|1968|Sergio Leone
La Dolce Vita|1960|Federico Fellini
Moonlight|2016|Barry Jenkins
Bicycle Thieves|1948|Vittorio De Sica
Rashomon|1950|Akira Kurosawa
Some Like It Hot|1959|Billy Wilder
2001: A Space Odyssey|1968|Stanley Kubrick
Minotaur|2026|Andrey Zvyagintsev
La Bola Negra|2026|Javier Calvo & Javier Ambrossi
The Unknown Woman|2006|Giuseppe Tornatore
When a Woman Ascends the Stairs|1960|Mikio Naruse
A City of Sadness|1989|Hou Hsiao-hsien
Murmur of the Heart|1971|Louis Malle
Ash Is Purest White|2018|Jia Zhangke
The Master|2012|Paul Thomas Anderson
Silence|2016|Martin Scorsese
A Touch of Sin|2013|Jia Zhangke
The Captive|2000|Chantal Akerman
The Act of Killing|2012|Joshua Oppenheimer
Eternity and a Day|1998|Theo Angelopoulos
Three Colours: Red|1994|Krzysztof Kieślowski
Raise the Red Lantern|1991|Zhang Yimou
To Live|1994|Zhang Yimou
Casino|1995|Martin Scorsese
Mommy|2014|Xavier Dolan
A Bronx Tale|1993|Robert De Niro
Vive L'Amour|1994|Tsai Ming-liang
The Wind Will Carry Us|1999|Abbas Kiarostami
Kikujiro|1999|Takeshi Kitano
Legends of the Fall|1994|Edward Zwick
The Wizard of Oz|1939|Victor Fleming
Invasion of the Body Snatchers|1956|Don Siegel
Badlands|1973|Terrence Malick
One Flew Over the Cuckoo's Nest|1975|Miloš Forman
Bonnie and Clyde|1967|Arthur Penn
The Graduate|1967|Mike Nichols
Breathless|1960|Jean-Luc Godard
Amélie|2001|Jean-Pierre Jeunet
Yi Yi|2000|Edward Yang
Children of Men|2006|Alfonso Cuarón
The Florida Project|2017|Sean Baker
4 Months, 3 Weeks and 2 Days|2007|Cristian Mungiu`.split('\n').map((s,i)=>{const [title,year,director]=s.split('|');return {id:String(i),title,year:Number(year),director}});
