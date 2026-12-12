/* TB #34: self-contained introductory textbook lessons  */
export const theoryLessons = [
  {
    "id": "F1",
    "title": "Coordinates, numbers and graphs",
    "tag": "FOUNDATIONS · Start here",
    "lead": "No calculus is assumed. We begin with the idea that a position can be described using numbers.",
    "sections": [
      {
        "heading": "The map on your laboratory bench",
        "body": "Picture a sheet of graph paper. The horizontal direction is called <strong>x</strong> and the vertical direction is <strong>y</strong>. The point (3,2) means go three units right and two units up. The origin (0,0) is where the axes meet. Negative numbers take you left or down."
      },
      {
        "heading": "From points to movement",
        "body": "A point tells us <em>where</em> something is. A vector tells us how far and in which direction to move: (3,2) means 3 right and 2 up, wherever we start. We can add two movements by adding their components."
      },
      {
        "heading": "How long is the arrow?",
        "body": "For a vector (a,b), a right-angled triangle has sides a and b. Pythagoras gives <code>length = √(a²+b²)</code>. This is the first connection between geometry and algebra."
      },
      {
        "heading": "Symbols as shorthand",
        "body": "Mathematics uses letters for quantities that can vary. A symbol is not a secret code: <code>x</code> is simply a number we have not specified yet. The notation <code>(x,y)</code> is a pair of numbers, not multiplication."
      }
    ],
    "example": "A vector (3,4) moves three units horizontally and four vertically. Its length is √(3²+4²) = √25 = 5. Two such movements, (3,4) and (−1,2), add to (2,6).",
    "question": "Start at (−2,1) and move by (3,−4). Where do you finish?",
    "answer": "Add the components: (−2+3, 1−4) = <strong>(1,−3)</strong>.",
    "takeaways": [
      "Coordinates tell you where; vectors tell you a displacement.",
      "A negative component means a movement in the opposite direction.",
      "Pythagoras measures the length of a vector."
    ],
    "lab": 1,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Arrow plotted on x and y axes\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><path d=\"M 45 14 V 149\" stroke=\"#cedded\"/><path d=\"M 84 14 V 149\" stroke=\"#cedded\"/><path d=\"M 123 14 V 149\" stroke=\"#cedded\"/><path d=\"M 162 14 V 149\" stroke=\"#cedded\"/><path d=\"M 201 14 V 149\" stroke=\"#cedded\"/><path d=\"M 240 14 V 149\" stroke=\"#cedded\"/><path d=\"M 279 14 V 149\" stroke=\"#cedded\"/><path d=\"M 318 14 V 149\" stroke=\"#cedded\"/><path d=\"M 25 21 H 317\" stroke=\"#cedded\"/><path d=\"M 25 53 H 317\" stroke=\"#cedded\"/><path d=\"M 25 85 H 317\" stroke=\"#cedded\"/><path d=\"M 25 117 H 317\" stroke=\"#cedded\"/><path d=\"M 25 149 H 317\" stroke=\"#cedded\"/><path d=\"M25 117 H320 M84 149 V14\" stroke=\"#356588\" stroke-width=\"1.5\"/><path d=\"M84 117 L215 45\" stroke=\"#e19b20\" stroke-width=\"4\" marker-end=\"url(#goldtip)\"/><text x=\"186\" y=\"32\" fill=\"#174f80\" font-size=\"15\">vector (3, 2)</text><text x=\"220\" y=\"137\" font-size=\"13\" fill=\"#174f80\">x</text><text x=\"90\" y=\"22\" font-size=\"13\" fill=\"#174f80\">y</text></svg>"
  },
  {
    "id": "F2",
    "title": "Equations, functions and graphs",
    "tag": "FOUNDATIONS · Before calculus",
    "lead": "A function is a machine: put in a number and it returns a number. Graphs let us see how the output changes.",
    "sections": [
      {
        "heading": "A mathematical machine",
        "body": "Take <code>f(x) = 2x + 1</code>. The symbol f is the name of the machine. If x=3, the result is 7; if x=0, the result is 1. An equals sign says two expressions describe the same quantity."
      },
      {
        "heading": "A graph is a record of the outputs",
        "body": "To draw y=f(x), choose some values of x and plot the corresponding y values. A straight-line graph arises from f(x)=mx+c, where m is the slope and c is the height at x=0."
      },
      {
        "heading": "Not every graph is a straight line",
        "body": "For <code>f(x)=x²</code>, the values at −2, −1, 0, 1 and 2 are 4, 1, 0, 1 and 4. The curve is a U-shaped parabola. You can describe temperature, height or electrical potential using functions too."
      },
      {
        "heading": "Two inputs",
        "body": "A function such as <code>f(x,y)=x²+y²</code> assigns one number to every point on a plane. In our laboratory, it can represent the height of a bowl. It is called a <em>scalar field</em>."
      }
    ],
    "example": "For f(x)=x²+1, we obtain f(0)=1, f(2)=5 and f(−3)=10. The input changes; the formula remains the same.",
    "question": "For f(x,y)=x²+y², find the value at (3,4).",
    "answer": "Substitute x=3 and y=4: 3²+4²=9+16=<strong>25</strong>.",
    "takeaways": [
      "A function turns input into output.",
      "A graph displays how the outputs vary.",
      "A scalar field is a function of position that returns one number."
    ],
    "lab": 3,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Nested contours of a hill and arrow pointing uphill\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><ellipse cx=\"165\" cy=\"83\" rx=\"124\" ry=\"64\" fill=\"#b4d7f2\"/><ellipse cx=\"165\" cy=\"83\" rx=\"91\" ry=\"47\" fill=\"#75b5e8\"/><ellipse cx=\"165\" cy=\"83\" rx=\"59\" ry=\"29\" fill=\"#2f78b2\"/><ellipse cx=\"165\" cy=\"83\" rx=\"22\" ry=\"11\" fill=\"#103b69\"/><path d=\"M225 84 L185 84\" stroke=\"#e19b20\" stroke-width=\"5\" marker-end=\"url(#goldtip)\"/><text x=\"229\" y=\"65\" font-size=\"14\" fill=\"#173d61\">uphill</text><text x=\"120\" y=\"153\" font-size=\"13\" fill=\"#173d61\">Contours of a hill</text></svg>"
  },
  {
    "id": "F3",
    "title": "Slopes and derivatives",
    "tag": "FOUNDATIONS · The key to calculus",
    "lead": "A derivative measures how quickly something changes. Think of the speedometer on a car or the steepness of a road.",
    "sections": [
      {
        "heading": "Average change",
        "body": "If a car travels 100 miles in 2 hours, its average speed is 50 miles per hour. Likewise a graph’s average slope between two points is <code>change in y / change in x</code>."
      },
      {
        "heading": "Instantaneous change",
        "body": "A road does not have the same gradient everywhere. To find the slope at one point, measure across a shorter and shorter interval. The limiting value is the <strong>derivative</strong>. We write <code>df/dx</code>, read “the derivative of f with respect to x”."
      },
      {
        "heading": "A simple rule",
        "body": "For f(x)=x², the derivative is 2x. At x=1 the slope is 2, at x=3 it is 6, and at x=0 the graph is flat. The derivative of 3x is 3; the derivative of a constant such as 7 is zero."
      },
      {
        "heading": "Why physicists need derivatives",
        "body": "Velocity is the derivative of position with respect to time; acceleration is the derivative of velocity. Later, derivatives with respect to position will tell us how temperature, wind and electromagnetic fields change."
      },
      {
        "heading": "Try the difference quotient",
        "body": "For f(x)=x² at x=2, take a small step h. The average slope is <code>((2+h)²−4)/h = 4+h</code>. As h approaches zero, the slope approaches 4. The exact derivative 2x gives the same result."
      }
    ],
    "example": "Suppose a position is x(t)=t² metres. Its velocity is dx/dt=2t metres per second. At t=3 seconds the instantaneous velocity is 6 m/s.",
    "question": "If f(x)=5x², what is df/dx at x=2?",
    "answer": "Differentiate to get 10x, then substitute x=2. The derivative is <strong>20</strong>.",
    "takeaways": [
      "A derivative is a local rate of change, not the value of the function.",
      "A constant has derivative zero.",
      "For x², the derivative is 2x."
    ],
    "lab": null,
    "diagram": null
  },
  {
    "id": "F4",
    "title": "Areas, integrals and partial derivatives",
    "tag": "FOUNDATIONS · Putting the pieces together",
    "lead": "Calculus has two complementary ideas: measure local change and add many tiny contributions.",
    "sections": [
      {
        "heading": "Summing small pieces",
        "body": "Suppose water flows through a pipe. Divide a time interval into tiny pieces and add the amount arriving in each piece. In the limit, that sum is an <strong>integral</strong>, written ∫. The symbol is a stretched-out S for “sum”."
      },
      {
        "heading": "Area under a graph",
        "body": "For a positive speed v(t), the area under its speed-versus-time graph gives distance travelled. If the speed is constantly 3 m/s for 4 seconds, the distance is 3×4=12 metres."
      },
      {
        "heading": "A quick antiderivative example",
        "body": "Because the derivative of x² is 2x, an integral of 2x is x² plus a constant. From x=0 to x=2, ∫2x dx = [x²] from 0 to 2 = 4. Definite integrals have boundaries; indefinite integrals do not."
      },
      {
        "heading": "When a function has two inputs",
        "body": "For f(x,y)=x²+3y², we can change x while holding y fixed: ∂f/∂x=2x. Or change y while holding x fixed: ∂f/∂y=6y. The rounded ∂ means <strong>partial derivative</strong>. This single idea unlocks gradient, divergence and curl."
      },
      {
        "heading": "Units and signs",
        "body": "If f is temperature in °C and x is distance in metres, ∂f/∂x is measured in °C/m. A negative derivative means the quantity is decreasing in that direction; the units matter."
      }
    ],
    "example": "For f(x,y)=x²+3y² at (2,1), the x-derivative is 2×2=4; the y-derivative is 6×1=6. These are the local slopes in the two coordinate directions.",
    "question": "For f(x,y)=4x²+y, find ∂f/∂x at (3,5).",
    "answer": "Hold y fixed, differentiate 4x² to get 8x, then set x=3: <strong>24</strong>.",
    "takeaways": [
      "An integral adds infinitely many tiny contributions.",
      "A partial derivative changes one input while holding the others fixed.",
      "Write units and check the sign of the result."
    ],
    "lab": null,
    "diagram": null
  },
  {
    "id": "1",
    "title": "Scalars and vectors",
    "tag": "EXPERIMENT 1",
    "lead": "Temperature is a scalar. Wind velocity is a vector. The difference is fundamental.",
    "sections": [
      {
        "heading": "One number or an arrow?",
        "body": "A scalar has magnitude but no direction: mass 2 kg, temperature 20°C, time 5 s. A vector has magnitude and direction: velocity 3 m/s east or displacement 4 m north."
      },
      {
        "heading": "Components turn arrows into arithmetic",
        "body": "Write a two-dimensional vector as <code>A=(Aₓ,Aᵧ)</code>. The components are its horizontal and vertical movements. Adding vectors means adding corresponding components: <code>(a,b)+(c,d)=(a+c,b+d)</code>."
      },
      {
        "heading": "Length and direction",
        "body": "The length is <code>|A|=√(Aₓ²+Aᵧ²)</code>. For a vector of length r at angle θ to the positive x-axis, components are <code>(r cosθ, r sinθ)</code>. Angles follow the usual anticlockwise convention."
      },
      {
        "heading": "The dot product",
        "body": "<code>A·B=AₓBₓ+AᵧBᵧ=|A||B|cosθ</code>. It is a scalar. A positive dot product means the arrows broadly align, zero means perpendicular, and negative means broadly opposite."
      },
      {
        "heading": "Why it matters later",
        "body": "A vector field is a different vector at each point. Understanding components is what lets us calculate a field’s divergence or curl."
      }
    ],
    "example": "Take A=(3,4) and B=(−1,2). Their sum is (2,6), its length is √40≈6.325, and A·B=3(−1)+4(2)=5.",
    "question": "Two vectors are A=(2,−1) and B=(4,3). Find the x-component of their sum and the dot product.",
    "answer": "x-component: 2+4=<strong>6</strong>. Dot product: 2×4+(−1)×3=<strong>5</strong>.",
    "takeaways": [
      "A scalar is one number; a vector includes direction.",
      "Components are the language of vector calculation.",
      "Dot product measures directional alignment."
    ],
    "lab": 1,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Arrow plotted on x and y axes\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><path d=\"M 45 14 V 149\" stroke=\"#cedded\"/><path d=\"M 84 14 V 149\" stroke=\"#cedded\"/><path d=\"M 123 14 V 149\" stroke=\"#cedded\"/><path d=\"M 162 14 V 149\" stroke=\"#cedded\"/><path d=\"M 201 14 V 149\" stroke=\"#cedded\"/><path d=\"M 240 14 V 149\" stroke=\"#cedded\"/><path d=\"M 279 14 V 149\" stroke=\"#cedded\"/><path d=\"M 318 14 V 149\" stroke=\"#cedded\"/><path d=\"M 25 21 H 317\" stroke=\"#cedded\"/><path d=\"M 25 53 H 317\" stroke=\"#cedded\"/><path d=\"M 25 85 H 317\" stroke=\"#cedded\"/><path d=\"M 25 117 H 317\" stroke=\"#cedded\"/><path d=\"M 25 149 H 317\" stroke=\"#cedded\"/><path d=\"M25 117 H320 M84 149 V14\" stroke=\"#356588\" stroke-width=\"1.5\"/><path d=\"M84 117 L215 45\" stroke=\"#e19b20\" stroke-width=\"4\" marker-end=\"url(#goldtip)\"/><text x=\"186\" y=\"32\" fill=\"#174f80\" font-size=\"15\">vector (3, 2)</text><text x=\"220\" y=\"137\" font-size=\"13\" fill=\"#174f80\">x</text><text x=\"90\" y=\"22\" font-size=\"13\" fill=\"#174f80\">y</text></svg>"
  },
  {
    "id": "2",
    "title": "Vector fields",
    "tag": "EXPERIMENT 2",
    "lead": "A vector field places an arrow at every point. It can represent wind, flowing water or an electric field.",
    "sections": [
      {
        "heading": "One arrow becomes a whole map",
        "body": "A field can be written <code>v(x,y)=(vₓ(x,y),vᵧ(x,y))</code>. Both components can depend on position, so the arrow you measure at one point may differ from the arrow next door."
      },
      {
        "heading": "How to read a field",
        "body": "At each point, a little arrow shows the local direction and size. Longer arrows usually mean greater magnitude, though some diagrams normalise lengths so the arrows remain legible."
      },
      {
        "heading": "Streamlines",
        "body": "A streamline is a curve whose tangent follows the vector field at each point. In a steady velocity field it shows the direction a small particle would follow. The field arrow is local information; the streamline joins many such directions."
      },
      {
        "heading": "Examples to recognise",
        "body": "A uniform flow <code>v=(1,0)</code> points right everywhere. An outward field <code>v=(x,y)</code> points away from the origin. A rotating field <code>v=(−y,x)</code> makes circles around the origin."
      },
      {
        "heading": "Magnitude and units",
        "body": "The field magnitude is <code>|v|=√(vₓ²+vᵧ²)</code>. For velocity fields, the units are metres per second; other vector fields have different physical units."
      }
    ],
    "example": "In the outward field v=(x,y), at (2,−1) the arrow is (2,−1). Its magnitude is √5≈2.236. At (0,0), the field is zero.",
    "question": "For v=(−y,x), what is the vector at (2,1)?",
    "answer": "Substitute x=2 and y=1: <strong>(−1,2)</strong>. It points left and up.",
    "takeaways": [
      "A field is a rule for one vector at every location.",
      "A streamline is everywhere tangent to the local field.",
      "The magnitude of a field can vary from point to point."
    ],
    "lab": 2,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Arrows radiating outward from a central point\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><circle cx=\"170\" cy=\"84\" r=\"7\" fill=\"#e19b20\"/><path d=\"M170 70 L170 32\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M170 98 L170 136\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M148 84 L90 84\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M192 84 L250 84\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M154 72 L111 41\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M186 72 L229 41\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M154 96 L111 127\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M186 96 L229 127\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><text x=\"13\" y=\"154\" fill=\"#173d61\" font-size=\"13\">More flow leaves the region than enters</text></svg>"
  },
  {
    "id": "3",
    "title": "Gradient",
    "tag": "EXPERIMENT 3",
    "lead": "The gradient is the arrow that points most steeply uphill on a landscape of scalar values.",
    "sections": [
      {
        "heading": "Start with a hill",
        "body": "Imagine a height function h(x,y). At each point you can ask, “What happens if I move slightly east?” and “What happens if I move slightly north?” Those questions give two partial derivatives."
      },
      {
        "heading": "Build the gradient",
        "body": "<code>∇f=(∂f/∂x, ∂f/∂y)</code>. The triangular symbol ∇ is pronounced “del” or “nabla”. Its components are the slopes in the x and y directions."
      },
      {
        "heading": "Direction and steepness",
        "body": "The gradient points in the direction of fastest increase. Its magnitude tells you the rate of steepest increase per unit distance. Moving perpendicular to the gradient, to first order, leaves the scalar unchanged."
      },
      {
        "heading": "Contours are the clue",
        "body": "Contours join points of equal f. Gradient arrows cross contours at right angles where the gradient is nonzero. Crowded contours often mean a steeper slope."
      },
      {
        "heading": "A stationary point",
        "body": "At the top of a smooth hill, the gradient may be zero. But a zero gradient does not by itself tell you whether you are at a maximum, minimum or saddle."
      }
    ],
    "example": "For f=x²+y², the gradient is (2x,2y). At (1,2), ∇f=(2,4). It points away from the origin; the bowl rises outward.",
    "question": "For a plane f(x,y)=3x−2y, what is the gradient?",
    "answer": "Take one partial derivative at a time: ∂f/∂x=3 and ∂f/∂y=−2. So <strong>∇f=(3,−2)</strong> everywhere.",
    "takeaways": [
      "Gradient turns a scalar field into a vector field.",
      "It points most steeply uphill.",
      "A zero gradient can occur at several kinds of stationary point."
    ],
    "lab": 3,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Nested contours of a hill and arrow pointing uphill\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><ellipse cx=\"165\" cy=\"83\" rx=\"124\" ry=\"64\" fill=\"#b4d7f2\"/><ellipse cx=\"165\" cy=\"83\" rx=\"91\" ry=\"47\" fill=\"#75b5e8\"/><ellipse cx=\"165\" cy=\"83\" rx=\"59\" ry=\"29\" fill=\"#2f78b2\"/><ellipse cx=\"165\" cy=\"83\" rx=\"22\" ry=\"11\" fill=\"#103b69\"/><path d=\"M225 84 L185 84\" stroke=\"#e19b20\" stroke-width=\"5\" marker-end=\"url(#goldtip)\"/><text x=\"229\" y=\"65\" font-size=\"14\" fill=\"#173d61\">uphill</text><text x=\"120\" y=\"153\" font-size=\"13\" fill=\"#173d61\">Contours of a hill</text></svg>"
  },
  {
    "id": "4",
    "title": "Divergence",
    "tag": "EXPERIMENT 4",
    "lead": "Divergence asks: is more of the field flowing out of a tiny region than flowing in?",
    "sections": [
      {
        "heading": "Imagine a little box",
        "body": "Put a tiny imaginary square in moving water. Measure the water crossing all four sides, counting outward flow as positive and inward flow as negative. If more leaves than enters, divergence is positive."
      },
      {
        "heading": "Its formula",
        "body": "For v=(vₓ,vᵧ), <code>∇·v=∂vₓ/∂x + ∂vᵧ/∂y</code>. The result is one number at each point, even though v itself is a vector."
      },
      {
        "heading": "Positive, negative and zero",
        "body": "Positive divergence means net outward flux per unit area; negative means net inward flux; zero means no net flux through a sufficiently small region. <strong>Zero divergence does not mean zero velocity</strong>."
      },
      {
        "heading": "A rotating flow",
        "body": "For v=(−y,x), both derivatives in the divergence formula vanish, so divergence is zero. Water could circle around a point without spreading out from it."
      },
      {
        "heading": "Units",
        "body": "For a velocity field in m/s, divergence has units s⁻¹. It is a spatial rate of expansion, not the total flow rate through an arbitrary large shape."
      }
    ],
    "example": "Let v=(2x,3y). Then ∂vₓ/∂x=2 and ∂vᵧ/∂y=3, so the divergence is 5 everywhere. For a small region of area 0.1 m², the outward flux is approximately 0.5 m²/s.",
    "question": "Find the divergence of v=(−2x,4y). Is a small region locally expanding or contracting?",
    "answer": "Differentiate: −2+4=<strong>2</strong>. The net local flux is outward: positive divergence.",
    "takeaways": [
      "Divergence is net outward flux per unit area in the small-region limit.",
      "It is a scalar.",
      "Divergence zero does not imply stillness."
    ],
    "lab": 4,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Arrows radiating outward from a central point\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><circle cx=\"170\" cy=\"84\" r=\"7\" fill=\"#e19b20\"/><path d=\"M170 70 L170 32\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M170 98 L170 136\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M148 84 L90 84\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M192 84 L250 84\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M154 72 L111 41\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M186 72 L229 41\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M154 96 L111 127\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M186 96 L229 127\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><text x=\"13\" y=\"154\" fill=\"#173d61\" font-size=\"13\">More flow leaves the region than enters</text></svg>"
  },
  {
    "id": "5",
    "title": "Curl",
    "tag": "EXPERIMENT 5",
    "lead": "Curl measures local spinning tendency. Our animated paddle wheel helps make this idea visible.",
    "sections": [
      {
        "heading": "The little paddle wheel",
        "body": "Imagine a freely rotating, very small wheel placed in the flow. Faster water on one side can turn it. That rotation is connected to the field’s curl. A flow may have curved streamlines without local rotation, and straight streamlines may coexist with shear and nonzero curl."
      },
      {
        "heading": "The two-dimensional formula",
        "body": "For v=(vₓ,vᵧ), the perpendicular component of curl is <code>(∇×v)z=∂vᵧ/∂x − ∂vₓ/∂y</code>. A positive result corresponds to anticlockwise rotation in our x-right, y-up picture."
      },
      {
        "heading": "Important factor of two",
        "body": "For a tiny ideal paddle wheel in a smooth velocity field, the local angular velocity is <code>ω = ½(∇×v)z</code>. This factor of two is essential. Curl is twice the fluid’s local angular velocity."
      },
      {
        "heading": "A classic field",
        "body": "Take <code>v=(−ky,kx)</code>, where k is constant. Its curl is k−(−k)=2k, so the wheel spins at angular velocity k. Its divergence is zero: rotation need not produce expansion."
      },
      {
        "heading": "Shear can rotate a wheel",
        "body": "For a horizontal shear flow v=(ay,0), the streamlines are horizontal, yet curl is −a. The small wheel can spin because flow speed differs between its upper and lower halves."
      }
    ],
    "example": "For v=(−3y,3x), the curl is 3−(−3)=6 s⁻¹. The local paddle-wheel angular velocity is 3 rad/s, not 6 rad/s.",
    "question": "For v=(2y,0), what is the curl and angular velocity?",
    "answer": "Curl = 0−2 = <strong>−2 s⁻¹</strong>. The local angular velocity is half: <strong>−1 rad/s</strong> (clockwise).",
    "takeaways": [
      "Curl measures local spinning tendency.",
      "In two dimensions it points perpendicular to the plane.",
      "An ideal tiny paddle wheel spins at half the local curl."
    ],
    "lab": 5,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Three-bladed paddle wheel in rotating flow\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><circle cx=\"170\" cy=\"79\" r=\"45\" fill=\"#fff7dc\" stroke=\"#d5ac57\" stroke-width=\"3\"/><path d=\"M170 79 L170 39 M170 79 L207 95 M170 79 L135 100\" stroke=\"#174f80\" stroke-width=\"6\"/><circle cx=\"170\" cy=\"79\" r=\"9\" fill=\"#e19b20\"/><path d=\"M105 125 Q62 70 120 34\" fill=\"none\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M215 30 Q279 82 233 129\" fill=\"none\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><text x=\"77\" y=\"155\" font-size=\"13\" fill=\"#173d61\">Small paddle wheel in a rotating flow</text></svg>"
  },
  {
    "id": "6",
    "title": "Line integrals",
    "tag": "THEORY CHAPTER · Apparatus to follow",
    "lead": "Sometimes we want to add up what a vector field does <em>along a particular route</em>.",
    "sections": [
      {
        "heading": "A route is not a point",
        "body": "Imagine walking along a winding path in a steady wind. At each tiny step, part of the wind points along your direction of travel, part across it. The component along the step contributes to the line integral."
      },
      {
        "heading": "The dot product returns",
        "body": "Write <code>∫C F·dr</code>, where C means the chosen curve and dr is a tiny directed step along it. The dot product measures the component of F along that step; the integral adds all contributions."
      },
      {
        "heading": "Orientation matters",
        "body": "Walk along the same path in reverse and the line integral changes sign, because dr points the other way. If the field is perpendicular to the path everywhere, the dot product is zero."
      },
      {
        "heading": "A physical example",
        "body": "Work done by a force along a path is <code>W = ∫C F·dr</code>. If F is in newtons and dr in metres, work is in joules."
      },
      {
        "heading": "A safe first calculation",
        "body": "For a constant vector F=(2,0), moving horizontally from (0,0) to (3,0) gives a line integral 2×3 = 6. If you move back, it is −6. For a constant field the result depends only on the net displacement."
      }
    ],
    "example": "Let F=(3,4), and walk from (0,0) to (2,1) along any path. Since F is constant, ∫F·dr = F·(2,1)=3×2+4×1=10.",
    "question": "In a constant force F=(5,0) N, travel straight from (0,0) to (0,3) m. How much work is done?",
    "answer": "Displacement is (0,3), perpendicular to force. F·Δr=5×0+0×3=<strong>0 J</strong>.",
    "takeaways": [
      "A line integral adds field components along a directed curve.",
      "The dot product tells you which part points along the path.",
      "Reversing the direction reverses the sign."
    ],
    "lab": null,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Curved path and tangent direction\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><path d=\"M35 134 Q87 22 163 90 T301 46\" fill=\"none\" stroke=\"#174f80\" stroke-width=\"5\"/><path d=\"M175 86 Q193 100 209 94\" fill=\"none\" stroke=\"#e19b20\" stroke-width=\"4\" marker-end=\"url(#goldtip)\"/><path d=\"M183 105 L232 64\" stroke=\"#e19b20\" stroke-width=\"4\" marker-end=\"url(#goldtip)\"/><text x=\"21\" y=\"25\" fill=\"#173d61\" font-size=\"13\">A route through a vector field</text><text x=\"237\" y=\"148\" fill=\"#173d61\" font-size=\"13\">tangent direction</text></svg>"
  },
  {
    "id": "7",
    "title": "Surface integrals",
    "tag": "THEORY CHAPTER · Apparatus to follow",
    "lead": "A surface integral adds a quantity over an area. For a vector field, we often measure how much passes through the surface.",
    "sections": [
      {
        "heading": "Turn a surface into tiny patches",
        "body": "Imagine holding a rectangular net in a flow. Subdivide it into very small patches. For each patch, measure the component of flow crossing the patch rather than skimming along it."
      },
      {
        "heading": "The surface normal",
        "body": "A normal is an arrow perpendicular to a surface. For an oriented surface, pick which direction is positive. Write <code>∬S F·n dS</code>, where n is the unit normal and dS is a tiny patch area."
      },
      {
        "heading": "Tilting the net",
        "body": "If the flow hits the net straight on, flux is greatest. Turn the net edge-on and the flux becomes zero. This cosine effect is already contained in the dot product F·n."
      },
      {
        "heading": "The difference from line integrals",
        "body": "Line integrals add contributions along a curve. Surface integrals add across a two-dimensional surface. Both are sums of very small contributions, but the geometry is different."
      },
      {
        "heading": "Three dimensions matter",
        "body": "An actual surface lives in 3D space even when it looks like a flat diagram. In our earlier 2D experiments, flux across a closed <em>curve</em> is the 2D counterpart."
      }
    ],
    "example": "Let F=(0,0,4) m/s and a horizontal patch have area 3 m² with upward normal n=(0,0,1). Flux = (F·n)×area = 4×3 = 12 m³/s.",
    "question": "The same horizontal patch is given a downward-pointing normal. What flux do you obtain?",
    "answer": "The normal reverses, so the signed flux becomes <strong>−12 m³/s</strong>.",
    "takeaways": [
      "Flux counts flow through a surface, not along it.",
      "A chosen normal determines the sign.",
      "Surface integrals sum tiny surface-patch contributions."
    ],
    "lab": null,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Square surface with outward normal arrows\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><rect x=\"122\" y=\"25\" width=\"110\" height=\"110\" rx=\"9\" fill=\"#c8e6f5\" stroke=\"#174f80\" stroke-width=\"3\"/><path d=\"M177 25 l0 -18\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><path d=\"M177 135 l0 18\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><path d=\"M122 81 l-23 0\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><path d=\"M232 81 l23 0\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><text x=\"17\" y=\"155\" font-size=\"13\" fill=\"#173d61\">Outward normal arrows define positive flux</text></svg>"
  },
  {
    "id": "8",
    "title": "Gauss’s theorem",
    "tag": "THEORY CHAPTER · Apparatus to follow",
    "lead": "Gauss’s divergence theorem connects what happens inside a region with what crosses its entire boundary.",
    "sections": [
      {
        "heading": "The boundary and the inside",
        "body": "Imagine a closed box containing flowing fluid. Divergence tells us the local net production or expansion of flow. Add divergence throughout the volume, and you obtain the total outward flux through the boundary."
      },
      {
        "heading": "The three-dimensional statement",
        "body": "<code>∭V (∇·F) dV = ∬∂V F·n dS</code>. The symbol ∂V means the boundary of volume V; n points outward. It equates a volume integral with a surface integral."
      },
      {
        "heading": "A 2D version you can picture",
        "body": "For a planar region R with boundary curve ∂R, <code>∬R (∇·F) dA = ∮∂R F·n ds</code>. This is the flux form of Green’s theorem and is the idea behind our square-flux measurement."
      },
      {
        "heading": "The accounting interpretation",
        "body": "Flow crossing an internal dividing wall exits one little cell and enters its neighbour, cancelling when we add all the cells. Only flow crossing the <em>outside</em> boundary remains."
      },
      {
        "heading": "Conditions matter",
        "body": "The field should be sufficiently smooth in the region and the boundary should be suitable for applying the theorem. A point singularity inside can require special care."
      }
    ],
    "example": "For F=(x,y,z), divergence is 1+1+1=3. Inside a unit cube, ∭V 3 dV = 3. Gauss’s theorem says the net outward flux through the six faces is also 3.",
    "question": "In two dimensions F=(x,y), divergence is 2. What is the outward flux through the boundary of a square with side 2?",
    "answer": "Area is 2²=4. Flux = divergence × area = 2×4=<strong>8</strong>.",
    "takeaways": [
      "Total outward flux equals the integral of divergence inside.",
      "Inner boundary contributions cancel.",
      "In 2D the analogous result is Green’s flux theorem."
    ],
    "lab": null,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Square surface with outward normal arrows\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><rect x=\"122\" y=\"25\" width=\"110\" height=\"110\" rx=\"9\" fill=\"#c8e6f5\" stroke=\"#174f80\" stroke-width=\"3\"/><path d=\"M177 25 l0 -18\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><path d=\"M177 135 l0 18\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><path d=\"M122 81 l-23 0\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><path d=\"M232 81 l23 0\" stroke=\"#e19b20\" stroke-width=\"3\" marker-end=\"url(#goldtip)\"/><text x=\"17\" y=\"155\" font-size=\"13\" fill=\"#173d61\">Outward normal arrows define positive flux</text></svg>"
  },
  {
    "id": "9",
    "title": "Stokes’ theorem",
    "tag": "THEORY CHAPTER · Apparatus to follow",
    "lead": "Stokes’ theorem connects the circulation around an edge with the curl over the surface it encloses.",
    "sections": [
      {
        "heading": "Circulation around a loop",
        "body": "Imagine walking around a closed track in a moving fluid. Add the component of flow along your walking direction at every step. The result is the circulation <code>∮C F·dr</code>."
      },
      {
        "heading": "Curl inside the loop",
        "body": "Local spin at different places contributes to the total circulation. Stokes’ theorem adds the curl component normal to a surface S spanning the loop: <code>∮∂S F·dr = ∬S (∇×F)·n dS</code>."
      },
      {
        "heading": "Choose consistent directions",
        "body": "The surface normal and direction around the boundary must agree by the right-hand rule. Reversing one without the other changes the sign and breaks the equality."
      },
      {
        "heading": "The planar case",
        "body": "For a flat region in the xy-plane with anticlockwise boundary, the result becomes <code>∮(P dx + Q dy) = ∬(∂Q/∂x − ∂P/∂y) dA</code>. This is Green’s circulation theorem."
      },
      {
        "heading": "Why it is useful",
        "body": "Sometimes the circulation around a complicated loop is hard to calculate but curl is simple, or vice versa. The theorem gives two equivalent ways to do the accounting."
      }
    ],
    "example": "For F=(−y,x), the planar curl is 2. Around an anticlockwise circle of radius 2, circulation = curl × area = 2×π×2² = 8π.",
    "question": "For F=(−y,x), what is the anticlockwise circulation around a unit square of area 1?",
    "answer": "Curl is 2 and area is 1, so circulation = <strong>2</strong>.",
    "takeaways": [
      "Circulation around a closed boundary equals curl flux through its surface.",
      "Orientation is essential.",
      "The planar form is Green’s circulation theorem."
    ],
    "lab": null,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Three-bladed paddle wheel in rotating flow\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><circle cx=\"170\" cy=\"79\" r=\"45\" fill=\"#fff7dc\" stroke=\"#d5ac57\" stroke-width=\"3\"/><path d=\"M170 79 L170 39 M170 79 L207 95 M170 79 L135 100\" stroke=\"#174f80\" stroke-width=\"6\"/><circle cx=\"170\" cy=\"79\" r=\"9\" fill=\"#e19b20\"/><path d=\"M105 125 Q62 70 120 34\" fill=\"none\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M215 30 Q279 82 233 129\" fill=\"none\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><text x=\"77\" y=\"155\" font-size=\"13\" fill=\"#173d61\">Small paddle wheel in a rotating flow</text></svg>"
  },
  {
    "id": "10",
    "title": "Laplacian",
    "tag": "THEORY CHAPTER · Apparatus to follow",
    "lead": "The Laplacian tells us how a scalar compares with its surroundings. It appears in heat flow, waves and electrical potential.",
    "sections": [
      {
        "heading": "Build it out of familiar ideas",
        "body": "First take the gradient ∇f: this is a vector field of uphill directions. Then take its divergence. The result is the Laplacian: <code>∇²f = ∇·(∇f)</code>."
      },
      {
        "heading": "Two dimensions",
        "body": "For a scalar f(x,y), <code>∇²f=∂²f/∂x²+∂²f/∂y²</code>. A second derivative is the derivative of a derivative: it measures how the slope itself changes."
      },
      {
        "heading": "A simple bowl",
        "body": "For f=x²+y², the x-second-derivative is 2 and the y-second-derivative is 2, so ∇²f=4. A tilted plane f=3x−y has Laplacian zero."
      },
      {
        "heading": "Heat diffusion",
        "body": "The heat equation in a uniform material is <code>∂T/∂t = α∇²T</code>, where α is thermal diffusivity. The Laplacian indicates the initial tendency of heat to spread into or out of a point."
      },
      {
        "heading": "Do not confuse it with gradient",
        "body": "A zero gradient means no first-order slope at a point. A zero Laplacian means the sum of the second derivatives is zero. They are different questions: a saddle can have zero gradient and zero Laplacian while still being very much curved."
      }
    ],
    "example": "For f=2x²+3y², the second x-derivative is 4 and the second y-derivative is 6, so ∇²f=10.",
    "question": "For f=x²−y², evaluate the 2D Laplacian.",
    "answer": "The second derivatives are 2 and −2, so <strong>∇²f=0</strong>. That does not mean the function is constant.",
    "takeaways": [
      "Laplacian is divergence of gradient.",
      "It adds the second partial derivatives.",
      "The Laplacian is central to diffusion and field equations."
    ],
    "lab": 3,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Nine cell grid with highlighted centre\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><rect x=\"125\" y=\"30\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"173\" y=\"30\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"221\" y=\"30\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"125\" y=\"76\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"173\" y=\"76\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#f4d99a\" stroke=\"#85aacb\"/><rect x=\"221\" y=\"76\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"125\" y=\"122\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"173\" y=\"122\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><rect x=\"221\" y=\"122\" width=\"43\" height=\"42\" rx=\"5\" fill=\"#c7e2f7\" stroke=\"#85aacb\"/><text x=\"154\" y=\"103\" fill=\"#573a04\" font-size=\"15\">f</text><text x=\"25\" y=\"154\" font-size=\"13\" fill=\"#173d61\">Compare the centre with its neighbours</text></svg>"
  },
  {
    "id": "11",
    "title": "Maxwell’s equations",
    "tag": "THEORY CHAPTER · Apparatus to follow",
    "lead": "The reward for learning these tools: four compact equations describing electricity, magnetism and electromagnetic waves.",
    "sections": [
      {
        "heading": "The four actors",
        "body": "E is the electric field, B is the magnetic field, ρ is electric charge density, and J is electric current density. The constants ε₀ and μ₀ describe the electromagnetic properties of free space. These fields live in three spatial dimensions."
      },
      {
        "heading": "Gauss’s law for electricity",
        "body": "<code>∇·E = ρ/ε₀</code>. Electric charge acts as a source or sink of electric flux. The integral version relates electric flux through a closed surface to charge enclosed."
      },
      {
        "heading": "Gauss’s law for magnetism",
        "body": "<code>∇·B = 0</code>. Magnetic field lines have no known isolated sources or sinks: they form continuous loops or extend across boundaries. This is not a claim that B itself must be zero."
      },
      {
        "heading": "Faraday’s induction law",
        "body": "<code>∇×E = −∂B/∂t</code>. A changing magnetic field creates a circulating electric field. The minus sign reflects Lenz’s law: induced effects oppose the change producing them."
      },
      {
        "heading": "Ampère–Maxwell law",
        "body": "<code>∇×B = μ₀J + μ₀ε₀∂E/∂t</code>. Magnetic curl is related to current and to changing electric fields. Maxwell’s added displacement-current term completes the law for varying fields."
      },
      {
        "heading": "How the pieces connect",
        "body": "Divergence handles sources; curl handles circulation; time derivatives handle change. In free space without charge or current, combining the equations leads to electromagnetic waves travelling at speed <code>c=1/√(μ₀ε₀)</code>."
      },
      {
        "heading": "A useful limit",
        "body": "Our working plots are two-dimensional illustrations of the mathematics. A realistic electromagnetic demonstration will need proper three-dimensional fields, physical units, boundary conditions and further validation."
      }
    ],
    "example": "In a charge-free region, ρ=0, so ∇·E=0. This does <strong>not</strong> mean E=0; a uniform nonzero electric field also has zero divergence.",
    "question": "Which Maxwell equation connects a changing magnetic field with the curl of the electric field?",
    "answer": "<strong>Faraday’s law:</strong> ∇×E = −∂B/∂t. The derivative is with respect to <em>time</em>, unlike the spatial derivatives used in curl.",
    "takeaways": [
      "Gauss laws describe electric sources and magnetic flux continuity.",
      "Faraday and Ampère–Maxwell laws describe circulating fields.",
      "All four equations describe three-dimensional fields and their evolution."
    ],
    "lab": null,
    "diagram": "<svg viewBox=\"0 0 340 168\" role=\"img\" aria-label=\"Electric charge with radiating field lines and a circulating field\"><defs><marker id=\"tip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#174f80\"/></marker><marker id=\"goldtip\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e19b20\"/></marker></defs><rect width=\"340\" height=\"168\" rx=\"9\" fill=\"#eaf3fd\"/><circle cx=\"92\" cy=\"78\" r=\"22\" fill=\"#c95f3b\"/><text x=\"83\" y=\"85\" fill=\"white\" font-size=\"24\">+</text><path d=\"M92 46 L92 20\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M92 110 L92 136\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M59 78 L32 78\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M125 78 L152 78\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M69 55 L50 36\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M115 55 L134 36\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M69 101 L50 120\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><path d=\"M115 101 L134 120\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><circle cx=\"252\" cy=\"78\" r=\"26\" fill=\"none\" stroke=\"#d9a331\" stroke-width=\"3\"/><path d=\"M252 23 Q296 30 298 78 T252 134 Q207 127 206 78 T252 23\" fill=\"none\" stroke=\"#174f80\" stroke-width=\"3\" marker-end=\"url(#tip)\"/><text x=\"41\" y=\"154\" font-size=\"13\" fill=\"#173d61\">electric charge</text><text x=\"223\" y=\"154\" font-size=\"13\" fill=\"#173d61\">circulation</text></svg>"
  }
];