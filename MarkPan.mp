@document=html
@title=My website

#home
head {color = red} Hello, World
p In this town everybody goes out partying except me Huss Huss Huss
go to about:link->#about
click (here:#about)

#about
img{width=100px,height=100px,alt="helloooo"} https://example.com/image

#table
head Vertical Table
|head1|cc|value1|
|head2|cc|value2|
|head3|cc|value3|

head Horizontal Table
|head1|head2|head3|
|cc|cc|cc|
|value1|value2|value3|

head Matrix Table #1
|body\head|head1|head2|head3|
|cc|cc|cc|cc|
|body1|value1|value2|value3|
|body2|value1|value2|value3|
|body3|value1|value2|value3|

head Matrix Table #2
|body\head|cc|head1|head2|head3|
|body1|cc|value1|value2|value3|
|body2|cc|value1|value2|value3|
|body3|cc|value1|value2|value3|