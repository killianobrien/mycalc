var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "ch-intro",
  "level": "1",
  "url": "ch-intro.html",
  "type": "Chapter",
  "number": "1",
  "title": "Introduction",
  "body": " Introduction   Text before the first section. With some inline mathematics . That looks nice.  And some displayed mathematics: .     "
},
{
  "id": "sec-seqs-defs",
  "level": "1",
  "url": "sec-seqs-defs.html",
  "type": "Section",
  "number": "2.1",
  "title": "Initial definitions",
  "body": " Initial definitions   Sequence   A sequence is a list of elements, indexed by the positive integers.  In these notes we will almost exclusively be considering sequences of real numbers. But mathematicians could talk of sequences of any sort of mathematical object.  We can use a single letter, say, decorated with an index subscript, to denote the elements of a sequence, as in . This sequence could be denoted as a whole by the notation or just simply , if the indexing is understood.  Variations might be to use the non-negative integers for the indexing, so the first element of the sequence would be rather than . Or perhaps start the indexing at some other integer.    This definition will be sufficient for our purposes, but more formal versions are possible. Some authors would define a sequence of real numbers as a function , i.e. is the function from the index values to the corresponding sequence elements. So then the list\/sequence of elements would be . An advantage of this would be to integrate our definitions with the already existing concept of a mathematical function, and not have to rely on introducing a new concept of list .   Some example sequences  These examples and the other ones in this section show some basic sequences and different ways to use the notation for the sequence element and index.     The sequence of positive integers themselves, . We could denote this as , where the defining rule is simply, for  .    The Fibonacci sequence denoted , where the rule is , i.e. each element is the sum of the previous two elements. This type of definition for a sequence, where each element is defined in terms of previous elements, is called a recurrence relation.     The sequence of odd positive integers , denoted by , defined by the rule .    The sequence of prime numbers denoted by . Unfortunately there is no easy to state formula known for the prime. We can specify an algorithm to find it, and various asymptotic results exist that can approximate the value of it. It can be proved that there an infinite number of primes, so the indexing declaration is valid. See more on this in your Number Theory and Abstract Algebra module next year.       Arithmetic sequences   An arithmetic sequence is one with a constant common difference between successive elements. So we can write such a sequence as , or , where , i.e. is the initial element and the common difference.     Geometric sequences   An geometric sequence is one with a constant common ratio between successive elements. So we can write such a sequence as , or , where , i.e. is the initial element and the common ratio.    Arithmetic and geometric sequences     The sequence of odd positive integers, is arithmetic. It is given by where .    The sequence of powers of , which begins is geometric. It is given by with initial element and common ratio .    A negative example. The sequence of reciprocals of the squares, , where is neither arithmetic nor geometric.    Are there any sequences that are both arithmetic and geometric?    Compound interest awarded on investments, or charged on loans, provide examples of geometric sequences. Suppose a bank overs a savings account with an annualy compounded interest rate of per year on an initial deposit of . Then the value, , of the deposit at the beginning of the year is given by .      "
},
{
  "id": "def-seq",
  "level": "2",
  "url": "sec-seqs-defs.html#def-seq",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Sequence.",
  "body": " Sequence   A sequence is a list of elements, indexed by the positive integers.  In these notes we will almost exclusively be considering sequences of real numbers. But mathematicians could talk of sequences of any sort of mathematical object.  We can use a single letter, say, decorated with an index subscript, to denote the elements of a sequence, as in . This sequence could be denoted as a whole by the notation or just simply , if the indexing is understood.  Variations might be to use the non-negative integers for the indexing, so the first element of the sequence would be rather than . Or perhaps start the indexing at some other integer.   "
},
{
  "id": "sec-seqs-defs-4",
  "level": "2",
  "url": "sec-seqs-defs.html#sec-seqs-defs-4",
  "type": "Example",
  "number": "2.1.2",
  "title": "Some example sequences.",
  "body": " Some example sequences  These examples and the other ones in this section show some basic sequences and different ways to use the notation for the sequence element and index.     The sequence of positive integers themselves, . We could denote this as , where the defining rule is simply, for  .    The Fibonacci sequence denoted , where the rule is , i.e. each element is the sum of the previous two elements. This type of definition for a sequence, where each element is defined in terms of previous elements, is called a recurrence relation.     The sequence of odd positive integers , denoted by , defined by the rule .    The sequence of prime numbers denoted by . Unfortunately there is no easy to state formula known for the prime. We can specify an algorithm to find it, and various asymptotic results exist that can approximate the value of it. It can be proved that there an infinite number of primes, so the indexing declaration is valid. See more on this in your Number Theory and Abstract Algebra module next year.     "
},
{
  "id": "def-arithmetic",
  "level": "2",
  "url": "sec-seqs-defs.html#def-arithmetic",
  "type": "Definition",
  "number": "2.1.3",
  "title": "Arithmetic sequences.",
  "body": " Arithmetic sequences   An arithmetic sequence is one with a constant common difference between successive elements. So we can write such a sequence as , or , where , i.e. is the initial element and the common difference.   "
},
{
  "id": "def-geometric",
  "level": "2",
  "url": "sec-seqs-defs.html#def-geometric",
  "type": "Definition",
  "number": "2.1.4",
  "title": "Geometric sequences.",
  "body": " Geometric sequences   An geometric sequence is one with a constant common ratio between successive elements. So we can write such a sequence as , or , where , i.e. is the initial element and the common ratio.   "
},
{
  "id": "sec-seqs-defs-7",
  "level": "2",
  "url": "sec-seqs-defs.html#sec-seqs-defs-7",
  "type": "Example",
  "number": "2.1.5",
  "title": "Arithmetic and geometric sequences.",
  "body": "Arithmetic and geometric sequences     The sequence of odd positive integers, is arithmetic. It is given by where .    The sequence of powers of , which begins is geometric. It is given by with initial element and common ratio .    A negative example. The sequence of reciprocals of the squares, , where is neither arithmetic nor geometric.    Are there any sequences that are both arithmetic and geometric?    Compound interest awarded on investments, or charged on loans, provide examples of geometric sequences. Suppose a bank overs a savings account with an annualy compounded interest rate of per year on an initial deposit of . Then the value, , of the deposit at the beginning of the year is given by .     "
},
{
  "id": "sec-seqs-mono",
  "level": "1",
  "url": "sec-seqs-mono.html",
  "type": "Section",
  "number": "2.2",
  "title": "Monotonic and bounded sequences",
  "body": " Monotonic and bounded sequences  Before considering the convergence of infinite sequences, we consider the possible increasing, decreasing and bounded behaviour of sequences.    An increasing sequence is one whose elements satisfy .  A decreasing sequence is one whose elements satisfy .  If the inequalities are strict inequalities then we would say the sequence is strictly increasing, or strictly decreasing, as appropriate. Or the inequalities might only hold true from some element onwards, in which case we would say the sequence is increasing\/decreasing from , as appropriate.  The term monotonic , refers to a sequence that is either increasing or decreasing. Similarly for strictly monotonic .    If one has a nice formula for a sequence then the quickest way to see of the sequence is monotonic might be to plot some elements of the sequence using a computer. There are many ways to do this. Here is a quick example of how to do this using Python and the Matplotlib library.   Here is an alternative way, and somewhat quicker, using the Sage language.   Investigating the first few elements of a sequence like this may provide evidence that a sequence is monotonic. However a more rigorous approach, that addresses all elements of the sequence, is needed if we want to formally prove that the sequence is monotonic. There are, at least, two approaches we can take to this. Suppose we are given a sequence and we wish to investigate its monotonic nature. By considering the difference or ratio of consecutive terms, and comparing this to or , we can draw conclusions about the monotonic nature of the sequence.   Consider the general difference, , between consecutive terms, and then compare this to , noting that and Of course, strictly increasing\/decreasing versions of these results hold if the inequalities are strict.    Provided the sequence elements are positive and never zero, consider the general ratio, , between consecutive terms, and then compare this to , noting that and Of course, strictly increasing\/decreasing versions of these results hold if the inequalities are strict.   Which approach to use might be based on personal preference or the particular form of the formula defining the sequence element.  An increasing, then decreasing sequence   Investigate the sequence defined by , and describe its increasing\/decreasing behaviour.    Consider the ratio of consecutive elements. . The quantity can be compared to . It is greater than for and less than for . So the sequence increases at first, but then decreases for all .     In the next section we will be developing the theory of convergence of infinite sequences, that phenomenon whereby the elements of an infinite sequence might get closer and closer to some limiting value, the further out alond the sequence once goes. Before introducing this concept, we define the bounded property of infinite sequences.  Bounded sequence   A sequence is bounded if and only if there exits a number such that for all the sequence elements satisfy . There are also weaker properties of being bounded above , i.e. , or bounded below , i.e. . The number is called the (upper\/lower) bound, as appropriate.    "
},
{
  "id": "def-monotonic",
  "level": "2",
  "url": "sec-seqs-mono.html#def-monotonic",
  "type": "Definition",
  "number": "2.2.1",
  "title": "",
  "body": "  An increasing sequence is one whose elements satisfy .  A decreasing sequence is one whose elements satisfy .  If the inequalities are strict inequalities then we would say the sequence is strictly increasing, or strictly decreasing, as appropriate. Or the inequalities might only hold true from some element onwards, in which case we would say the sequence is increasing\/decreasing from , as appropriate.  The term monotonic , refers to a sequence that is either increasing or decreasing. Similarly for strictly monotonic .   "
},
{
  "id": "sec-seqs-mono-9",
  "level": "2",
  "url": "sec-seqs-mono.html#sec-seqs-mono-9",
  "type": "Example",
  "number": "2.2.2",
  "title": "An increasing, then decreasing sequence.",
  "body": "An increasing, then decreasing sequence   Investigate the sequence defined by , and describe its increasing\/decreasing behaviour.    Consider the ratio of consecutive elements. . The quantity can be compared to . It is greater than for and less than for . So the sequence increases at first, but then decreases for all .    "
},
{
  "id": "def-bounded",
  "level": "2",
  "url": "sec-seqs-mono.html#def-bounded",
  "type": "Definition",
  "number": "2.2.3",
  "title": "Bounded sequence.",
  "body": "Bounded sequence   A sequence is bounded if and only if there exits a number such that for all the sequence elements satisfy . There are also weaker properties of being bounded above , i.e. , or bounded below , i.e. . The number is called the (upper\/lower) bound, as appropriate.   "
},
{
  "id": "sec-seqs-convergence",
  "level": "1",
  "url": "sec-seqs-convergence.html",
  "type": "Section",
  "number": "2.3",
  "title": "Convergence",
  "body": " Convergence  Introductory and motivational remarks.   Convergence (informal)   Let . A sequence converges to the limit if and only if as increases, the elements of the sequence get closer and closer to , or equivalently, the distance gets closer and closer to .  Other notation and language used to say that the sequence  converges to the limit is to say that tends to as tends to , or in symbolic form , or , where the latter expression is read as \"the limit, as tends to , is \" .  If a sequence is not convergent then we say that it is divergent .   Some sequences are divergent because their terms keep increasing in absolute value without any upper bound, in which case we can write or . The first of these says that the term $y_n$ increase in positive value without any upper bound, and the second says that the terms $y_n$ get large and negative without any lower bound. However although this notation and phrasing is used quite commonly we should be careful. Such sequences are still divergent, and we should certainly not treat (whatever it is really) as a number like any other.  A convergent sequence   It is not too hard to appreciate the convergence of some simple sequences, for instance . The numbers are getting smaller and smaller and moreover they are getting arbitrarily small , i.e. given any small number , eventually the fractions will get smaller than .    While the definition given in allows us to understand the idea of convergence, a more rigorous formal definition is needed to prove results about the concept of convergence.   Convergence (formal)   The sequence converges to the limit if and only if given any there exists a postive integer such that for all the inequality holds.    This definition is important, and forms the basis of much of the following material on the theory of sequences. We shall be using the definition in two main ways.   To prove that certain given sequences either do or do not converge to a given limit.    To prove theorems about the convergence of sequences.   We will only do a few examples of type 1 work, and a lot more of type 2 work.  You should spend enough time thinking about this definition, and examining the way it is used in this chapter, to really get a feel for what it is saying and how it works.  It is worth considering the compact form of the definition expressed in logical symbols, i.e. .  Recalling the formal definition   Think of ways to turn this into more colloquial English, while still retaining the mathematical precision needed. One version is given in the answer below.      For every given measure of closeness, , to the limit, , a point, , can be found so that the ALL the sequence elements after this point ( ) are within a distance of , i.e. .      The definition and the roles of the parameters in the definition can make more sense when one pictures a graphical plot of the sequence elements decorated with the definition parameters, as in .   Illustrating the roles of , and in the formal definition of sequence convergence       Think about the effect of varying the value of in . Decreasing will narrow the band around the limit, while increasing will widen the band around the limit. As the band narrows we will probably have to choose larger and larger values of to satisfy the convergence definition.  Let's return to the previous example to see the formal definition working.  A convergent sequence    .    As this is our first example working with the formal definition we shall provide a lot of discussion and explanation in this solution.  In the notation given in the formal definition, , we have and here. Since we have to demonstrate that, given any  , there exits a value , we should work with a general , not any specific value. It is customary to do this by starting our argument with the following phrase.  Let be given.  The that we have to find is such that, if , then . So let us examine this inequality in more detail.   So let us choose to be any natural number satisfying . That such a number exists is due to the Archimedean property of the natural and real numbers, i.e. that there is no largest natural or real number.  Having chosen such a value for we note that it now satisfies the property .  This shows that the formal definition of convergence is satisfied, and so we have proved that as , as claimed.    "
},
{
  "id": "def-convergence-informal",
  "level": "2",
  "url": "sec-seqs-convergence.html#def-convergence-informal",
  "type": "Definition",
  "number": "2.3.1",
  "title": "Convergence (informal).",
  "body": " Convergence (informal)   Let . A sequence converges to the limit if and only if as increases, the elements of the sequence get closer and closer to , or equivalently, the distance gets closer and closer to .  Other notation and language used to say that the sequence  converges to the limit is to say that tends to as tends to , or in symbolic form , or , where the latter expression is read as \"the limit, as tends to , is \" .  If a sequence is not convergent then we say that it is divergent .  "
},
{
  "id": "sec-seqs-convergence-5",
  "level": "2",
  "url": "sec-seqs-convergence.html#sec-seqs-convergence-5",
  "type": "Example",
  "number": "2.3.2",
  "title": "A convergent sequence.",
  "body": "A convergent sequence   It is not too hard to appreciate the convergence of some simple sequences, for instance . The numbers are getting smaller and smaller and moreover they are getting arbitrarily small , i.e. given any small number , eventually the fractions will get smaller than .   "
},
{
  "id": "def-convergence-formal",
  "level": "2",
  "url": "sec-seqs-convergence.html#def-convergence-formal",
  "type": "Definition",
  "number": "2.3.3",
  "title": "Convergence (formal).",
  "body": " Convergence (formal)   The sequence converges to the limit if and only if given any there exists a postive integer such that for all the inequality holds.   "
},
{
  "id": "sec-seqs-convergence-11",
  "level": "2",
  "url": "sec-seqs-convergence.html#sec-seqs-convergence-11",
  "type": "Checkpoint",
  "number": "2.3.4",
  "title": "Recalling the formal definition.",
  "body": "Recalling the formal definition   Think of ways to turn this into more colloquial English, while still retaining the mathematical precision needed. One version is given in the answer below.      For every given measure of closeness, , to the limit, , a point, , can be found so that the ALL the sequence elements after this point ( ) are within a distance of , i.e. .     "
},
{
  "id": "fig-epsilonN",
  "level": "2",
  "url": "sec-seqs-convergence.html#fig-epsilonN",
  "type": "Figure",
  "number": "2.3.5",
  "title": "",
  "body": " Illustrating the roles of , and in the formal definition of sequence convergence      "
},
{
  "id": "sec-seqs-convergence-16",
  "level": "2",
  "url": "sec-seqs-convergence.html#sec-seqs-convergence-16",
  "type": "Example",
  "number": "2.3.6",
  "title": "A convergent sequence.",
  "body": "A convergent sequence    .    As this is our first example working with the formal definition we shall provide a lot of discussion and explanation in this solution.  In the notation given in the formal definition, , we have and here. Since we have to demonstrate that, given any  , there exits a value , we should work with a general , not any specific value. It is customary to do this by starting our argument with the following phrase.  Let be given.  The that we have to find is such that, if , then . So let us examine this inequality in more detail.   So let us choose to be any natural number satisfying . That such a number exists is due to the Archimedean property of the natural and real numbers, i.e. that there is no largest natural or real number.  Having chosen such a value for we note that it now satisfies the property .  This shows that the formal definition of convergence is satisfied, and so we have proved that as , as claimed.   "
},
{
  "id": "sec-seqs-convergence-properties",
  "level": "1",
  "url": "sec-seqs-convergence-properties.html",
  "type": "Section",
  "number": "2.4",
  "title": "Convergence properties",
  "body": " Convergence properties  In this section we shall establish and discuss several properties of sequence convergence, i.e. common or general ways that convergent sequences behave, and how they interact with the operations of addition and multiplication that we can apply to sequences. Many of the ideas behind these properties will re-occur later in the context of the convergence of series, function values and properties of differentiation and integration.  The first result, , about the uniqueness of limits may seem obvious at first. But what if two different numbers were extremely close together on the number line - could a single sequence be getting closer and closer to both of them? The proof shows that this can not happen. It's a good first example of how the formal definition can be used to prove things about convergence itself.   Proof by contradiction  The proof is also a good demonstration of the logical principle of proof by contradiction . For the technique of proof-by-contradiction we make the assumption that the result we are trying to prove is in fact false. From this assumption we then derive a clear contradiction of something we already know to be true. The only way to resolve this then is to accept that the assumption we made is itself false, i.e that the result we are trying to prove is in fact true!    Uniqueness of limits   If a sequence converges then its limit is unique, i.e. if and as , then .    Suppose that a sequence converges to limits . We use the technique of proof by contradiction. If we assume that and are distinct, i.e. that , then we can let . Since there exists an such that for every we have . Similarly, since there exists an such that for every we have .  We wish to make use of both of these inequalities simultaneously. So we set . Now for every we can say .  This chain of relations has established that for all  But this last statement is a clear contradiction as a real number cannot be strictly less than itself.  So we conclude that the assumption that led to this conclusion must itself be false, i.e. that and are indeed the same. This proves the result. ◻    Triangle inequality  The uniqueness proof used the triangle inequality The absolute value, , of real numbers satisfies the following property: for all real numbers and we have . This can be shown by considering the four possibilities for the positivity\/negativity of x and y. Generalizations of the triangle inequality hold in many other geometric and algebraic settings (e.g. vector spaces). The name triangle inequality comes from the context of vector geometry where this property expresses the fact that a side length of a triangle is always less than (or equal to in the case of a triangle degenerated to a straight line) the sum of the lengths of the other two sides.   The next result, , says that every convergent sequence is bounded. Again this is something that seems quite plausible at first perhaps, but whose proof requires careful handling of the maximum principle.   Convergent implies bounded   Every convergent sequence is bounded.    Consider a convergent sequence . Suppose that as . We know there exists a positive integer such that for all we have , this implies that for all we have . This shows that the sequence is eventually bounded, i.e. after element . But this just leaves a finite number of terms at the beginning to consider. So let . Then we can say that for all we have , i.e. that the sequence is bounded.     Maximums (or minimums) of infinite sets  Could we not have proved this theorem in one line? By setting the bound to be the maximum absolute value of the sequence elements? Well actually it is not that simple. The maximum (or minimum) of a finite set of numbers is unproblematic - it is simply the largest (or smallest) of the numbers in the set. However care must be taken when considering the maximum (or minimum) of an infinite set, as the max or min may not exist. Consider the sequence where . This sequence has no maximum value!    Why  There is nothing special about the use of in this proof that a convergent sequence is bounded. We could have used any strictly positive value. All that was needed was to separate the sequence elements into two sets, a finite set of sequence elements at the beginning of the sequence (that we can then take the maximum absolute value of), and then the infinite tail of the sequence that is bounded within the interval of radius around the limit .   Knowing that a sequence is bounded and either increasing or decreasing is enough to guarantee that it converges.   Monotone Convergence Theorem   Every bounded monotonic sequence is convergent.    We shall not discuss the proof of this is in detail in this course. It essentially follows from the least-upper bound principle of the real numbers.    The next theorem describes how convergence interacts with the arithmetic operations of addition and multiplication that we can extend to sequences.  Algebra of limits theorem   Let and be two convergent sequences with , where and . New sequences can be formed from the elements and using addition and multiplication. The following new sequences are all convergent and have the expected limits:     Linear Combinations:  where are any pair of non-zero coefficients,     Products:       Quotients: (assuming that and for all , )       First we prove the linear combinations part.  Assume that we have convergent sequences and with and . Let . Let be given. Since both sequences are convergent we can say that there exists and such that for all we have , and that for all we have . We wish to make use of both inequalities simultaneously so we let . Then for all we have     From the above relations we can extract the required criterion for convergence, namely for all we have . This proves the linearity part of the theorem.  Next we prove the products part.  Suppose that and as before and that is given.  By convergence there exist positive integers and such that for all we have and for all we have . We wish to use both ineqaualties so we let and now for all we have From the above relations we can extract the required criterion for convergence, namely for all we have . This proves the product part of the theorem.  Next we prove the quotients part. We will simplify matters by first proving a special case that if (with ) then . Then the general quotient case can be derived from this special case and the product case, since we can re-express as .  The relevant absolute value to examine is To ensure that this absolute value is less than we will have to arrange a lower bound for the denominator and a suitable upper bound for the numerator. By convergence there exists a positive integer such that for all we have , which implies that . Also by convergence, there exists a positive integer such that for all we have . So letting then for all we have which gives us the required inequality to conclude that as claimed. Together with the remarks above this proves the quotients part of the theorem.     The proof of the algebra of limits theorem exploits the formal definition of convergence in various ways depending on the context. In each case, what guides the particular choice of value for the known convergence of or is the desire to achieve the appropriate inequality in the end of the form . Study the three cases carefully and work to an understanding of why the various values of were chosen.   The algebra of limits theorem can allow us to find the limits of sequences that are formed from sequences with known convergence properties. By referring to the theorem we can provide rigorous arguments to justify the limit of the sequence in question, based on limits of simpler sequences.   Applying the algebra of limits theorem   Consider the sequence where By applying the various parts of the algebra of limits theorem we can see how to find the limit of this convergent sequence.     .    "
},
{
  "id": "sec-seqs-convergence-properties-4",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#sec-seqs-convergence-properties-4",
  "type": "Note",
  "number": "2.4.1",
  "title": "Proof by contradiction.",
  "body": " Proof by contradiction  The proof is also a good demonstration of the logical principle of proof by contradiction . For the technique of proof-by-contradiction we make the assumption that the result we are trying to prove is in fact false. From this assumption we then derive a clear contradiction of something we already know to be true. The only way to resolve this then is to accept that the assumption we made is itself false, i.e that the result we are trying to prove is in fact true!  "
},
{
  "id": "thm-seq-unique-limit",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#thm-seq-unique-limit",
  "type": "Theorem",
  "number": "2.4.2",
  "title": "Uniqueness of limits.",
  "body": " Uniqueness of limits   If a sequence converges then its limit is unique, i.e. if and as , then .    Suppose that a sequence converges to limits . We use the technique of proof by contradiction. If we assume that and are distinct, i.e. that , then we can let . Since there exists an such that for every we have . Similarly, since there exists an such that for every we have .  We wish to make use of both of these inequalities simultaneously. So we set . Now for every we can say .  This chain of relations has established that for all  But this last statement is a clear contradiction as a real number cannot be strictly less than itself.  So we conclude that the assumption that led to this conclusion must itself be false, i.e. that and are indeed the same. This proves the result. ◻   "
},
{
  "id": "sec-seqs-convergence-properties-6",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#sec-seqs-convergence-properties-6",
  "type": "Note",
  "number": "2.4.3",
  "title": "Triangle inequality.",
  "body": "Triangle inequality  The uniqueness proof used the triangle inequality The absolute value, , of real numbers satisfies the following property: for all real numbers and we have . This can be shown by considering the four possibilities for the positivity\/negativity of x and y. Generalizations of the triangle inequality hold in many other geometric and algebraic settings (e.g. vector spaces). The name triangle inequality comes from the context of vector geometry where this property expresses the fact that a side length of a triangle is always less than (or equal to in the case of a triangle degenerated to a straight line) the sum of the lengths of the other two sides.  "
},
{
  "id": "thm-seq-convergent-bounded",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#thm-seq-convergent-bounded",
  "type": "Theorem",
  "number": "2.4.4",
  "title": "Convergent implies bounded.",
  "body": " Convergent implies bounded   Every convergent sequence is bounded.    Consider a convergent sequence . Suppose that as . We know there exists a positive integer such that for all we have , this implies that for all we have . This shows that the sequence is eventually bounded, i.e. after element . But this just leaves a finite number of terms at the beginning to consider. So let . Then we can say that for all we have , i.e. that the sequence is bounded.   "
},
{
  "id": "sec-seqs-convergence-properties-9",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#sec-seqs-convergence-properties-9",
  "type": "Note",
  "number": "2.4.5",
  "title": "Maximums (or minimums) of infinite sets.",
  "body": " Maximums (or minimums) of infinite sets  Could we not have proved this theorem in one line? By setting the bound to be the maximum absolute value of the sequence elements? Well actually it is not that simple. The maximum (or minimum) of a finite set of numbers is unproblematic - it is simply the largest (or smallest) of the numbers in the set. However care must be taken when considering the maximum (or minimum) of an infinite set, as the max or min may not exist. Consider the sequence where . This sequence has no maximum value!  "
},
{
  "id": "sec-seqs-convergence-properties-10",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#sec-seqs-convergence-properties-10",
  "type": "Note",
  "number": "2.4.6",
  "title": "Why <span class=\"process-math\">\\(\\epsilon =1?\\)<\/span>",
  "body": " Why  There is nothing special about the use of in this proof that a convergent sequence is bounded. We could have used any strictly positive value. All that was needed was to separate the sequence elements into two sets, a finite set of sequence elements at the beginning of the sequence (that we can then take the maximum absolute value of), and then the infinite tail of the sequence that is bounded within the interval of radius around the limit .  "
},
{
  "id": "thm-seq-monotone-convergence",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#thm-seq-monotone-convergence",
  "type": "Theorem",
  "number": "2.4.7",
  "title": "Monotone Convergence Theorem.",
  "body": " Monotone Convergence Theorem   Every bounded monotonic sequence is convergent.    We shall not discuss the proof of this is in detail in this course. It essentially follows from the least-upper bound principle of the real numbers.   "
},
{
  "id": "thm-seq-algebra",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#thm-seq-algebra",
  "type": "Theorem",
  "number": "2.4.8",
  "title": "Algebra of limits theorem.",
  "body": "Algebra of limits theorem   Let and be two convergent sequences with , where and . New sequences can be formed from the elements and using addition and multiplication. The following new sequences are all convergent and have the expected limits:     Linear Combinations:  where are any pair of non-zero coefficients,     Products:       Quotients: (assuming that and for all , )       First we prove the linear combinations part.  Assume that we have convergent sequences and with and . Let . Let be given. Since both sequences are convergent we can say that there exists and such that for all we have , and that for all we have . We wish to make use of both inequalities simultaneously so we let . Then for all we have     From the above relations we can extract the required criterion for convergence, namely for all we have . This proves the linearity part of the theorem.  Next we prove the products part.  Suppose that and as before and that is given.  By convergence there exist positive integers and such that for all we have and for all we have . We wish to use both ineqaualties so we let and now for all we have From the above relations we can extract the required criterion for convergence, namely for all we have . This proves the product part of the theorem.  Next we prove the quotients part. We will simplify matters by first proving a special case that if (with ) then . Then the general quotient case can be derived from this special case and the product case, since we can re-express as .  The relevant absolute value to examine is To ensure that this absolute value is less than we will have to arrange a lower bound for the denominator and a suitable upper bound for the numerator. By convergence there exists a positive integer such that for all we have , which implies that . Also by convergence, there exists a positive integer such that for all we have . So letting then for all we have which gives us the required inequality to conclude that as claimed. Together with the remarks above this proves the quotients part of the theorem.   "
},
{
  "id": "sec-seqs-convergence-properties-15",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#sec-seqs-convergence-properties-15",
  "type": "Note",
  "number": "2.4.9",
  "title": "",
  "body": " The proof of the algebra of limits theorem exploits the formal definition of convergence in various ways depending on the context. In each case, what guides the particular choice of value for the known convergence of or is the desire to achieve the appropriate inequality in the end of the form . Study the three cases carefully and work to an understanding of why the various values of were chosen.  "
},
{
  "id": "sec-seqs-convergence-properties-17",
  "level": "2",
  "url": "sec-seqs-convergence-properties.html#sec-seqs-convergence-properties-17",
  "type": "Example",
  "number": "2.4.10",
  "title": "Applying the algebra of limits theorem.",
  "body": " Applying the algebra of limits theorem   Consider the sequence where By applying the various parts of the algebra of limits theorem we can see how to find the limit of this convergent sequence.     .   "
},
{
  "id": "sec-seqs-exercises",
  "level": "1",
  "url": "sec-seqs-exercises.html",
  "type": "Section",
  "number": "2.5",
  "title": "Sequence exercises",
  "body": " Sequence exercises    Write down the first five terms of the sequence where is given by                          For each of the sequences in question 1 above write down a simplified expression for the term .    Determine whether the sequence is increasing or decreasing, where is given by     ,     ,     ,     .      Consider the sequence determined by the following rules for . Which ones are convergent? Determine the limit if one exists. Hint: l’Hospital’s rule can be used for the first two.     ,     ,     ,     ,           Use the Monotone Convergence Theorem to prove that the sequence converges where     Prove that the sequence is divergent, where Hint: Show that the sequence is unbounded.    Consider the general arithmetic sequence where . Let denote the sum of the first elements of the sequence . Obtain a formula for in terms of . Hint: Consider the quantity as the sum of with itself in the reverse order .    Consider the general geometric sequence where . Let denote the sum of the first elements of the sequence . Obtain a formula for in terms of . Hint: Consider the quantity .    Using the algebra of sequences theorem find the limit of the following convergent sequences.     where      where .    Point out carefully the places where the theorem is being used.    Consider the function where When Newton’s method for root finding is applied to the sequence is produced where is defined by the recurrence relation Newton’s method claims that should converge to , the root of . Use the algebra of sequences theorem to prove that: if has a non-zero limit then that limit equals .    Investigate the long term behavior of the following sequences, i.e. are they increasing or decreasing, do they converge or diverge, are they bounded or unbounded?                          "
},
{
  "id": "sec-series-definitions",
  "level": "1",
  "url": "sec-series-definitions.html",
  "type": "Section",
  "number": "3.1",
  "title": "Basic definitions",
  "body": " Basic definitions  A series is the name given to the concept\/object where we take a sequence of terms and add them all together term by term.  Series   A series is the sum of the terms of a sequence.    We can represent series using addition and subtraction signs as in or using the sigma notation ( is the capital Greek letter sigma) as in A series can contain a finite number of terms as in or an infinite number of terms as in, If a series contains only a finite number of terms then the series will sum to a finite value (assuming, as we are here, that the terms of the series are all finite quantities). If a series has an infinite number of terms then the series may or may not sum to a finite value. The precise definition of summing to a finite value is given by the following. First we define what is meant by the partial sums of an infinite series  Partial sums   Consider an infinite series . The -partial sum, , of the series is the finite series     "
},
{
  "id": "def-series",
  "level": "2",
  "url": "sec-series-definitions.html#def-series",
  "type": "Definition",
  "number": "3.1.1",
  "title": "Series.",
  "body": "Series   A series is the sum of the terms of a sequence.   "
},
{
  "id": "def-partial-sums",
  "level": "2",
  "url": "sec-series-definitions.html#def-partial-sums",
  "type": "Definition",
  "number": "3.1.2",
  "title": "Partial sums.",
  "body": "Partial sums   Consider an infinite series . The -partial sum, , of the series is the finite series    "
},
{
  "id": "sec-series-convergence",
  "level": "1",
  "url": "sec-series-convergence.html",
  "type": "Section",
  "number": "3.2",
  "title": "Convergence",
  "body": " Convergence  Convergence for series   The series converges to the limit (or sum) if the sequence of its partial sums, , is a convergent sequence and If this is the case then we can simply write   A series is divergent if the sequence of its partial sums is a divergent sequence.    It is not hard to think of examples of divergent series.  A divergent series   Consider the series This series is clearly divergent as the partial sums are increasing without any upper bound, and so cannot form a convergent sequence (see theorem ).    However it is not so obvious that convergent series exist (beyond the trivial example of a series where the terms are all zero after some point).  A convergent series   Consider the series The convergence of this series can be appreciated when we interpret the terms as measuring the size of step taken along a line. We see that the partial sums of the series get closer and closer to 1, but never go beyond 1. Indeed the series does converge to 1. This can be proved using the partial sum formula for a geometric series and making use of the algebra of sequences theorem.    This example shows that it is possible to have an infinite number of terms and yet for them still to sum to a finite value. This happens because the terms are getting smaller and smaller, the terms themselves are converging to zero, when viewed as sequence. However this type of behaviour does not guarantee convergence for a series, as the next example shows.   The harmonic series   Consider the series The terms of this series are indeed converging to zero, but yet the series does not converge. It increases without any upper bound, albeit very slowly. This fact can be proved with the aid of a grouping argument.    For series that contain a mixture of positive and negative terms it is helpful to be able to refer to the convergence of the related series of absolute values.   Absolute convergence   A series is absolutely convergent if the series of absolute values, , is a convergent series. If the series is convergent but the series of absolute values, , is divergent, then the original series is said to be conditionally convergent.    The importance of conditional convergence is given by the following result which we shall quote without proof.    If a series is absolutely convergent then it is convergent. Moreover, the terms of an absolutely convergent series can be rearranged in any way and the resulting series will still converge to the same sum. However if a series is conditionally convergent then rearranging its terms can yield a series which sums to a different value.    Omitted.     Tails  For an infinite series we note that the convergence or divergence of the series is not altered if some finite collection of the terms of the series are changed.  For suppose that we change to and to . If the original series is convergent, say then changing these values will mean the new series converges to .  On the other hand if the series is divergent it is because the sequence of partial sums, , fails to converge. The partial sums, , of the new series, for , will satisfy , and so these too will still fail to converge.  Both of these arguments extend to any finite collection of terms. By a tail of the series we mean any series of the form , for some positive integer , i.e. the original series less some finite collection of initial terms. If we can prove that some tail of the series is convergent, then so will the original series be convergent. Similarly, if we can show that some tail of the series is divergent, then so will the original series be divergent. These ideas occur in some of the proofs of the series convergence tests later in the chapter.    Linear combinations of series   Suppose that we have two convergent series and such that Then for any pair we have a new series which is convergent and satisfies     This can be proved using the linearity property for convergence of sequences. We do not need to descend to arguments but just use the definition for series convergence in terms of the partial sums.  Letting and denote the partial sums, i.e. and we make the following deductions.      Why was the presentation reversed here? In that we started with the claimed limit and worked our way towards ?   "
},
{
  "id": "def-series-convergence",
  "level": "2",
  "url": "sec-series-convergence.html#def-series-convergence",
  "type": "Definition",
  "number": "3.2.1",
  "title": "Convergence for series.",
  "body": "Convergence for series   The series converges to the limit (or sum) if the sequence of its partial sums, , is a convergent sequence and If this is the case then we can simply write   A series is divergent if the sequence of its partial sums is a divergent sequence.   "
},
{
  "id": "sec-series-convergence-4",
  "level": "2",
  "url": "sec-series-convergence.html#sec-series-convergence-4",
  "type": "Example",
  "number": "3.2.2",
  "title": "A divergent series.",
  "body": "A divergent series   Consider the series This series is clearly divergent as the partial sums are increasing without any upper bound, and so cannot form a convergent sequence (see theorem ).   "
},
{
  "id": "sec-series-convergence-6",
  "level": "2",
  "url": "sec-series-convergence.html#sec-series-convergence-6",
  "type": "Example",
  "number": "3.2.3",
  "title": "A convergent series.",
  "body": "A convergent series   Consider the series The convergence of this series can be appreciated when we interpret the terms as measuring the size of step taken along a line. We see that the partial sums of the series get closer and closer to 1, but never go beyond 1. Indeed the series does converge to 1. This can be proved using the partial sum formula for a geometric series and making use of the algebra of sequences theorem.   "
},
{
  "id": "sec-series-convergence-8",
  "level": "2",
  "url": "sec-series-convergence.html#sec-series-convergence-8",
  "type": "Example",
  "number": "3.2.4",
  "title": "The harmonic series.",
  "body": " The harmonic series   Consider the series The terms of this series are indeed converging to zero, but yet the series does not converge. It increases without any upper bound, albeit very slowly. This fact can be proved with the aid of a grouping argument.   "
},
{
  "id": "def-series-absolute-convergence",
  "level": "2",
  "url": "sec-series-convergence.html#def-series-absolute-convergence",
  "type": "Definition",
  "number": "3.2.5",
  "title": "Absolute convergence.",
  "body": " Absolute convergence   A series is absolutely convergent if the series of absolute values, , is a convergent series. If the series is convergent but the series of absolute values, , is divergent, then the original series is said to be conditionally convergent.   "
},
{
  "id": "thm-series-absolute-convergence",
  "level": "2",
  "url": "sec-series-convergence.html#thm-series-absolute-convergence",
  "type": "Theorem",
  "number": "3.2.6",
  "title": "",
  "body": "  If a series is absolutely convergent then it is convergent. Moreover, the terms of an absolutely convergent series can be rearranged in any way and the resulting series will still converge to the same sum. However if a series is conditionally convergent then rearranging its terms can yield a series which sums to a different value.    Omitted.   "
},
{
  "id": "thm-series-lin-combs",
  "level": "2",
  "url": "sec-series-convergence.html#thm-series-lin-combs",
  "type": "Theorem",
  "number": "3.2.7",
  "title": "Linear combinations of series.",
  "body": " Linear combinations of series   Suppose that we have two convergent series and such that Then for any pair we have a new series which is convergent and satisfies     This can be proved using the linearity property for convergence of sequences. We do not need to descend to arguments but just use the definition for series convergence in terms of the partial sums.  Letting and denote the partial sums, i.e. and we make the following deductions.    "
},
{
  "id": "sec-series-convergence-15",
  "level": "2",
  "url": "sec-series-convergence.html#sec-series-convergence-15",
  "type": "Question",
  "number": "3.2.8",
  "title": "",
  "body": " Why was the presentation reversed here? In that we started with the claimed limit and worked our way towards ?  "
},
{
  "id": "sec-series-convergence-tests",
  "level": "1",
  "url": "sec-series-convergence-tests.html",
  "type": "Section",
  "number": "3.3",
  "title": "Convergence tests",
  "body": " Convergence tests  We will introduce various tests that can be used to assess the convergence \/ divergence of a series.  General Term Test   If a sequence has a non-zero limit (or no limit at all) then the associated series will diverge. Equivalently, by forming the contra-positive we can quote this test as: If a series converges then the associated sequence of terms converges to zero. Symbolically these two statements are               Suppose that converges and let denote the partial sum as before, i.e. as . Let be given. There exists a such that for all we have . This implies that for all we have , i.e. the sequence can be shown to be eventually arbitrarily close to zero. This is equivalent to the definition for as . So this proves the second form of the theorem.    Contrapositive  We note the use of the contrapositive in the statement of the General Term Test. The contrapositive of a statement is the statement . These two statements are logically equivalent , i.e. they both have the same truth value. If one is true then so is the other. If the result one is trying to prove take the form of an implication, then sometimes the contrapositive of the result may be easier to prove directly.   But note that a series can still diverge even if the sequence of terms converges to zero. For example the harmonic series , diverges even though as . The General Term Test gives no information about the behaviour of the harmonic series. The divergence of the harmonic series can be shown by using the integral test (see later) as well as the earlier term-grouping argument.  A geometric series is, as the name suggests, the sum of the terms of a geometric sequence. The convergence of a geometric series can be determined using the following test.  Geometric Series Test   The geometric series converges trivially if . If then it converges if and only if , in which case     The convergent case is clear. So we assume that . If then divergence is clear as the series is just . So assume and let denote the partial sum, i.e. . Most of the terms in the difference will cancel leaving the closed form equation Then by the definition of convergence foran infinite series and the algebra of limits theorem we have If or then diverges, and hence so does the series. If then as , in which case the sum of the series is , as required.     The integral test        Integral Test   Consider a series and suppose that there exists a continuous function which has positive decreasing values and that for all . If the improper integral exists and is finite, then the original series converges. If the improper integral above does not have a finite value then the original series diverges.    We sketch the main idea of the proof here based on the typical situation depicted in figure . To make the argument rigourous we should rephrase it in terms of the partial sums and partial integrals and use a careful limiting argument.  There we see the graph of decreasing function shown in black. The grey rectangles all have width 1 and the rectangle has height . Interpreting the integral and series in terms of area we see that is the area between the graph and the -axis from to and that the series is the total area of all the rectangles. Due to the decreasing nature of the function , each rectangle protrudes a bit above the graph of . If we let denote the sum of the areas of all these protrusions then we have Note that is a well defined finite quantity as the sum of the areas of the protrusions constitute an increasing sequence of partial sums that is bounded above (for they would all fit inside the first rectangle without overlaps) and hence by the Monotone Convergence Theorem this series is convergent.  So if the original series and integral differ by a finite quantity then each converges if and only if the other does.     Euler-Mascheroni constant  In the case where the function is the reciprocal function , the quantity is known as the Euler-Mascheroni constant, an important quantity in analysis and number theory where it occurs in many settings. It is still not known whether the Euler-Mscheroni constant is irrational or not, though most would bet that it is.   There now follow two types of comparison test which assess the convergence of a given series by comparing its terms to the terms of a known convergent or divergent series.   Standard Comparison Test   Suppose that is a series consisting of non-negative terms, i.e. for all , , and that is a known convergent series of non-negative terms and is a known divergent series of non-negative terms. Then   if for all , , then is convergent,    if for all , , then is divergent.       We sketch the main idea of the proofs. Let denote the sum of the convergent comparator series, i.e. . Then the partial sums of the series constitute an increasing sequence converging to . Suppose that for all we have . Since each partial sum is bounded above by (as is an upper-bound for the partial sum ), these partial sums consitute an increasing sequence which is bounded above. Therefore, by the Monotone Convergence theorem , the sequence of partial sums is convergent as , and converges to a limit which also satisfies .  The partial sums, , of a divergent series of positive terms will constitute an unbounded increasing sequence. Suppose that for all we have . Then the partial sums satisfy and hence the partial sums also form an increasing unbounded sequence, hence divergent.     Good and bad behaviour  A nice way to think about\/remember this result is in terms of the good and bad behaviour shown by a series. A convergent series of positive terms converges because the terms behave well (i.e. are small enough). If then the terms are behaving better and so also converges.  Similarly a divergent series diverges because its terms behave badly (i.e. they're too large), so if then the terms are behaving worse, and so also diverges.    Limit Comparison Test   Suppose that is a series consisting of non-negative terms, i.e. for all , , and that is a known convergent series of strictly positive terms (i.e. for all , ) and is a known divergent series of strictly positive terms. Then   if and then is convergent,    if and , then is divergent.       This limit comparison test can be proved with the aid of the standard comparison test applied to a suitable tail of the series. First we prove the convergent case. By the convergence of the ratio there exists a positive integer such that for all we have , hence and hence . Therefore the standard comparison test says that the tail series converges and hence so does the original series .  The divergent case is handled in a similar manner. By the convergence of the ratio there exists a positive integer such that for all we have , hence and hence . Therefore the standard comparison test says that the tail series diverges and hence so does the original series .     More good and bad behaviour  Again this result can be boiled down to good\/bad behaviour. If then eventually  acts like a scalar multiple of . So if behaves well (or badly), so does .   The choice for the comparison series is often a geometric series or a hyper-harmonic series for some . Using the integral test we can show that the hypermonic series converges when and diverges otherwise. The alternating hyper-harmonic series converges absolutely when , converges conditionally when and diverges otherwise.   The Alternating Series Test        Alternating Series Test   Consider the alternating series where the are all positive and decreasing, i.e. for all , . If then the original alternating series is convergent. But if then the alternating series is divergent.    We give a sketch of the main idea here. Consider a typical alternating series satisfying the conditions of the theorem. The partial sums, , of such a series are shown plotted in figure   The partial sums are split into two subsequences, those of odd index, , shown in grey, and those of even index, , shown in black.  Due to the alternating nature of the series and the decreasing absolute value of the step size , i.e. the difference between each partial sum and the next, the odd subsequence of partial sums constitutes an increasing sequence which is bounded above. Similarly the even subsequence constitutes a decreasing sequence which is bounded below. By the Monotone Convergence Theorem each subsequence is convergent, i.e. and as . But since the step size , , converges to zero, the difference between and must be arbitrarily small, i.e. zero and hence and the complete sequence of partial sums is convergent to this limit, i.e. the series is convergent.     Ratio Test   Consider the series of positive terms, i.e. for all , . Suppose that the sequence of the ratios of consectutive terms is convergent and that If then the series is convergent. If then the series is divergent. For the remaining case we can not draw a conclusion about the series’ convergence.    The proof of the ratio test involves a combination of a limiting argument, the application of the standard comparison test and the use of the geometric series test. It's a nice example of building upon previous results in order to establish new results.  Suppose satisfies the conditions of the theorem and that Choose a suitable , say . Then there exists a positive integer such that for all we have , i.e. . Hence, for all we have Repeatedly applying this inequality allows us to say that for all we have Note that the series is a convergent geometric series, since . So by the standard comparison test the series is also convergent. Therefore our original series has a convergent tail, and hence is convergent as required.  On the other hand is we suppose that then we follow a similar argument that this time compares a tail of our series to a divergent geometric series , for some (remember this time ). This implies that our series has a divergent tail and hence is itself divergent, as required.  In the remaining case where then trying the above ideas will only allow us to say that has worse behaviour than a known convergent series and better behaviour than a known divergent series. But neither of these allow us to draw a conclusion about the behaviour of .     Root Test   Consider the series of non-negative terms, i.e. for all , . Suppose that If then the original series is convergent, if then the series diverges. For the remaining case we can not draw a conclusion about the series' convergence.    We can prove this by comparing to a geometric series with common ratio . Hence the re-appearance of the and criteria. The details are left as an exercise.    "
},
{
  "id": "thm-general-term-test",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-general-term-test",
  "type": "Theorem",
  "number": "3.3.1",
  "title": "General Term Test.",
  "body": "General Term Test   If a sequence has a non-zero limit (or no limit at all) then the associated series will diverge. Equivalently, by forming the contra-positive we can quote this test as: If a series converges then the associated sequence of terms converges to zero. Symbolically these two statements are               Suppose that converges and let denote the partial sum as before, i.e. as . Let be given. There exists a such that for all we have . This implies that for all we have , i.e. the sequence can be shown to be eventually arbitrarily close to zero. This is equivalent to the definition for as . So this proves the second form of the theorem.   "
},
{
  "id": "sec-series-convergence-tests-4",
  "level": "2",
  "url": "sec-series-convergence-tests.html#sec-series-convergence-tests-4",
  "type": "Remark",
  "number": "3.3.2",
  "title": "Contrapositive.",
  "body": "Contrapositive  We note the use of the contrapositive in the statement of the General Term Test. The contrapositive of a statement is the statement . These two statements are logically equivalent , i.e. they both have the same truth value. If one is true then so is the other. If the result one is trying to prove take the form of an implication, then sometimes the contrapositive of the result may be easier to prove directly.  "
},
{
  "id": "thm-geometric-series-test",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-geometric-series-test",
  "type": "Theorem",
  "number": "3.3.3",
  "title": "Geometric Series Test.",
  "body": "Geometric Series Test   The geometric series converges trivially if . If then it converges if and only if , in which case     The convergent case is clear. So we assume that . If then divergence is clear as the series is just . So assume and let denote the partial sum, i.e. . Most of the terms in the difference will cancel leaving the closed form equation Then by the definition of convergence foran infinite series and the algebra of limits theorem we have If or then diverges, and hence so does the series. If then as , in which case the sum of the series is , as required.   "
},
{
  "id": "fig-integral-test",
  "level": "2",
  "url": "sec-series-convergence-tests.html#fig-integral-test",
  "type": "Figure",
  "number": "3.3.4",
  "title": "",
  "body": " The integral test      "
},
{
  "id": "thm-integral-test",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-integral-test",
  "type": "Theorem",
  "number": "3.3.5",
  "title": "Integral Test.",
  "body": " Integral Test   Consider a series and suppose that there exists a continuous function which has positive decreasing values and that for all . If the improper integral exists and is finite, then the original series converges. If the improper integral above does not have a finite value then the original series diverges.    We sketch the main idea of the proof here based on the typical situation depicted in figure . To make the argument rigourous we should rephrase it in terms of the partial sums and partial integrals and use a careful limiting argument.  There we see the graph of decreasing function shown in black. The grey rectangles all have width 1 and the rectangle has height . Interpreting the integral and series in terms of area we see that is the area between the graph and the -axis from to and that the series is the total area of all the rectangles. Due to the decreasing nature of the function , each rectangle protrudes a bit above the graph of . If we let denote the sum of the areas of all these protrusions then we have Note that is a well defined finite quantity as the sum of the areas of the protrusions constitute an increasing sequence of partial sums that is bounded above (for they would all fit inside the first rectangle without overlaps) and hence by the Monotone Convergence Theorem this series is convergent.  So if the original series and integral differ by a finite quantity then each converges if and only if the other does.   "
},
{
  "id": "sec-series-convergence-tests-10",
  "level": "2",
  "url": "sec-series-convergence-tests.html#sec-series-convergence-tests-10",
  "type": "Remark",
  "number": "3.3.6",
  "title": "Euler-Mascheroni constant.",
  "body": " Euler-Mascheroni constant  In the case where the function is the reciprocal function , the quantity is known as the Euler-Mascheroni constant, an important quantity in analysis and number theory where it occurs in many settings. It is still not known whether the Euler-Mscheroni constant is irrational or not, though most would bet that it is.  "
},
{
  "id": "thm-comparison-standard",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-comparison-standard",
  "type": "Theorem",
  "number": "3.3.7",
  "title": "Standard Comparison Test.",
  "body": " Standard Comparison Test   Suppose that is a series consisting of non-negative terms, i.e. for all , , and that is a known convergent series of non-negative terms and is a known divergent series of non-negative terms. Then   if for all , , then is convergent,    if for all , , then is divergent.       We sketch the main idea of the proofs. Let denote the sum of the convergent comparator series, i.e. . Then the partial sums of the series constitute an increasing sequence converging to . Suppose that for all we have . Since each partial sum is bounded above by (as is an upper-bound for the partial sum ), these partial sums consitute an increasing sequence which is bounded above. Therefore, by the Monotone Convergence theorem , the sequence of partial sums is convergent as , and converges to a limit which also satisfies .  The partial sums, , of a divergent series of positive terms will constitute an unbounded increasing sequence. Suppose that for all we have . Then the partial sums satisfy and hence the partial sums also form an increasing unbounded sequence, hence divergent.   "
},
{
  "id": "sec-series-convergence-tests-13",
  "level": "2",
  "url": "sec-series-convergence-tests.html#sec-series-convergence-tests-13",
  "type": "Remark",
  "number": "3.3.8",
  "title": "Good and bad behaviour.",
  "body": " Good and bad behaviour  A nice way to think about\/remember this result is in terms of the good and bad behaviour shown by a series. A convergent series of positive terms converges because the terms behave well (i.e. are small enough). If then the terms are behaving better and so also converges.  Similarly a divergent series diverges because its terms behave badly (i.e. they're too large), so if then the terms are behaving worse, and so also diverges.  "
},
{
  "id": "thm-comparison-limit",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-comparison-limit",
  "type": "Theorem",
  "number": "3.3.9",
  "title": "Limit Comparison Test.",
  "body": " Limit Comparison Test   Suppose that is a series consisting of non-negative terms, i.e. for all , , and that is a known convergent series of strictly positive terms (i.e. for all , ) and is a known divergent series of strictly positive terms. Then   if and then is convergent,    if and , then is divergent.       This limit comparison test can be proved with the aid of the standard comparison test applied to a suitable tail of the series. First we prove the convergent case. By the convergence of the ratio there exists a positive integer such that for all we have , hence and hence . Therefore the standard comparison test says that the tail series converges and hence so does the original series .  The divergent case is handled in a similar manner. By the convergence of the ratio there exists a positive integer such that for all we have , hence and hence . Therefore the standard comparison test says that the tail series diverges and hence so does the original series .   "
},
{
  "id": "sec-series-convergence-tests-15",
  "level": "2",
  "url": "sec-series-convergence-tests.html#sec-series-convergence-tests-15",
  "type": "Remark",
  "number": "3.3.10",
  "title": "More good and bad behaviour.",
  "body": " More good and bad behaviour  Again this result can be boiled down to good\/bad behaviour. If then eventually  acts like a scalar multiple of . So if behaves well (or badly), so does .  "
},
{
  "id": "fig-alternating-series",
  "level": "2",
  "url": "sec-series-convergence-tests.html#fig-alternating-series",
  "type": "Figure",
  "number": "3.3.11",
  "title": "",
  "body": " The Alternating Series Test      "
},
{
  "id": "thm-alternating-series",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-alternating-series",
  "type": "Theorem",
  "number": "3.3.12",
  "title": "Alternating Series Test.",
  "body": " Alternating Series Test   Consider the alternating series where the are all positive and decreasing, i.e. for all , . If then the original alternating series is convergent. But if then the alternating series is divergent.    We give a sketch of the main idea here. Consider a typical alternating series satisfying the conditions of the theorem. The partial sums, , of such a series are shown plotted in figure   The partial sums are split into two subsequences, those of odd index, , shown in grey, and those of even index, , shown in black.  Due to the alternating nature of the series and the decreasing absolute value of the step size , i.e. the difference between each partial sum and the next, the odd subsequence of partial sums constitutes an increasing sequence which is bounded above. Similarly the even subsequence constitutes a decreasing sequence which is bounded below. By the Monotone Convergence Theorem each subsequence is convergent, i.e. and as . But since the step size , , converges to zero, the difference between and must be arbitrarily small, i.e. zero and hence and the complete sequence of partial sums is convergent to this limit, i.e. the series is convergent.   "
},
{
  "id": "thm-ratio-test",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-ratio-test",
  "type": "Theorem",
  "number": "3.3.13",
  "title": "Ratio Test.",
  "body": " Ratio Test   Consider the series of positive terms, i.e. for all , . Suppose that the sequence of the ratios of consectutive terms is convergent and that If then the series is convergent. If then the series is divergent. For the remaining case we can not draw a conclusion about the series’ convergence.    The proof of the ratio test involves a combination of a limiting argument, the application of the standard comparison test and the use of the geometric series test. It's a nice example of building upon previous results in order to establish new results.  Suppose satisfies the conditions of the theorem and that Choose a suitable , say . Then there exists a positive integer such that for all we have , i.e. . Hence, for all we have Repeatedly applying this inequality allows us to say that for all we have Note that the series is a convergent geometric series, since . So by the standard comparison test the series is also convergent. Therefore our original series has a convergent tail, and hence is convergent as required.  On the other hand is we suppose that then we follow a similar argument that this time compares a tail of our series to a divergent geometric series , for some (remember this time ). This implies that our series has a divergent tail and hence is itself divergent, as required.  In the remaining case where then trying the above ideas will only allow us to say that has worse behaviour than a known convergent series and better behaviour than a known divergent series. But neither of these allow us to draw a conclusion about the behaviour of .   "
},
{
  "id": "thm-root-test",
  "level": "2",
  "url": "sec-series-convergence-tests.html#thm-root-test",
  "type": "Theorem",
  "number": "3.3.14",
  "title": "Root Test.",
  "body": " Root Test   Consider the series of non-negative terms, i.e. for all , . Suppose that If then the original series is convergent, if then the series diverges. For the remaining case we can not draw a conclusion about the series' convergence.    We can prove this by comparing to a geometric series with common ratio . Hence the re-appearance of the and criteria. The details are left as an exercise.   "
},
{
  "id": "sec-series-power-series",
  "level": "1",
  "url": "sec-series-power-series.html",
  "type": "Section",
  "number": "3.4",
  "title": "Power Series",
  "body": " Power Series  Using series we can define a class of functions called power series . We shall look at some basic examples here and return to this topic later when we are discussing the differential calculus.   Power Series   A sequence of terms defines a power series function by the formula     Of course this formula for may only make sense for certain values of the argument . For some values of the series may converge but for some values it may diverge. We can investigate this matter using the ratio test.  According to the ratio test the series formula for will converge when which is equivalent, after simplifying, to    Radius of Convergence   The quantity defined by is known as the radius of convergence of the series . The series converges if and diverges if .    Note that the ratio test does not tell us about the convergence of the series when . That will have to be determined by other methods.  An important source of power series comes from applying Taylor's theorem.   Taylor's Theorem   Suppose that on an interval the function can be differentiated times, for some . Then there exists a number such that where is the Lagrange remainder and is given by    Proof omitted.     Taylor's theorem provides us with a way of generating power series approximations to function values. By writing for in the above equation we get an equivalent form referred to as the Taylor polynomial expansion of about the point : It is often the case that as and then we may represent the function using its Taylor series expansion about the point :   Two important things to note are that for all we have and that if then   The special case where we expand a function about the point gives rise to what is called a Maclaurin series .   Maclaurin series   The Taylor series expansion of a function about the point is called the Maclaurin series of ,     We shall return to the topic of Taylor series after we have studied differentiation in more detail.  In table you will see Maclaurin series of some standard functions.   Some standard Maclaurin series    Maclarin series  Interval of convergence                                                 "
},
{
  "id": "def-power-series",
  "level": "2",
  "url": "sec-series-power-series.html#def-power-series",
  "type": "Definition",
  "number": "3.4.1",
  "title": "Power Series.",
  "body": " Power Series   A sequence of terms defines a power series function by the formula    "
},
{
  "id": "def-radius-convergence",
  "level": "2",
  "url": "sec-series-power-series.html#def-radius-convergence",
  "type": "Definition",
  "number": "3.4.2",
  "title": "Radius of Convergence.",
  "body": " Radius of Convergence   The quantity defined by is known as the radius of convergence of the series . The series converges if and diverges if .   "
},
{
  "id": "thm-taylors-theorem",
  "level": "2",
  "url": "sec-series-power-series.html#thm-taylors-theorem",
  "type": "Theorem",
  "number": "3.4.3",
  "title": "Taylor’s Theorem.",
  "body": " Taylor's Theorem   Suppose that on an interval the function can be differentiated times, for some . Then there exists a number such that where is the Lagrange remainder and is given by    Proof omitted.    "
},
{
  "id": "def-maclaurin-series",
  "level": "2",
  "url": "sec-series-power-series.html#def-maclaurin-series",
  "type": "Definition",
  "number": "3.4.4",
  "title": "Maclaurin series.",
  "body": " Maclaurin series   The Taylor series expansion of a function about the point is called the Maclaurin series of ,    "
},
{
  "id": "table-Mac",
  "level": "2",
  "url": "sec-series-power-series.html#table-Mac",
  "type": "Table",
  "number": "3.4.5",
  "title": "Some standard Maclaurin series",
  "body": " Some standard Maclaurin series    Maclarin series  Interval of convergence                                                "
},
{
  "id": "sec-series-exercises",
  "level": "1",
  "url": "sec-series-exercises.html",
  "type": "Section",
  "number": "3.5",
  "title": "Series exercises",
  "body": " Series exercises     Investigate the convergence of the following series,                     Using a diagram of the number line investigate the convergence of the following series,     The geometric series has partial sums given by   Use this result to investigate the convergence of the series . Hint: Let denote partial sum of this series. Consider the quantity ....     Recall from the lecture that the geometric series has partial sums given by Therefore the series is convergent only when , in which case the infinite series sums to .  For the following definitions of determine whether the series converges and if so find the sum of the series.     .           Consider the series Show that this is a convergent series by finding the partial fraction expansion of and examining the partial sum .    Consider the infinite decimal expansion By expressing this as a suitable geometric series find the rational number represented by the decimal expansion.    Determine whether the following series is convergent or divergent     Determine whether the following series are convergent or divergent                          Determine whether the following series converges or diverges:     Determine whether the following series converges or diverges:     Determine whether the following series converges or diverges:     Determine whether the following series converges or diverges:     Determine whether the following series converges or diverges:     Determine whether the following series converges or diverges:     Determine whether the following series converges or diverges:     Write down the MacLaurin series (i.e. Taylor series about ) for the exponential function, .  Hence find the decimal expansion of correct to four decimal places.    Find the maximum error in the approximation given that .    Approximate to four decimal places using an appropriate Taylor series.    "
},
{
  "id": "sec-functions-defs",
  "level": "1",
  "url": "sec-functions-defs.html",
  "type": "Section",
  "number": "4.1",
  "title": "Basic definitions and notation",
  "body": " Basic definitions and notation   Function   A function  from a set to a set is a rule which assigns elements of the set to elements of . It must do this in such a way that to each element of there is one and only one element of associated to it.  This condition is sometimes referred to as saying that functions are single-valued .     Domain, co-domain, argument, value   We can write to denote that is a function from the set to the set . The set is called the domain of and is called the co-domain of . An element is called an argument of the function and we use to denote the associated element of , called the value of the function at the argument .  Note that there is no requirement that all the elements of the co-domain occur as values of the function but there is a requirement that a value is defined for every element\/argument from the domain of .      The square root function is the function from the domain of positive real numbers to the co-domain , defined by the formula       The trigonometric sine function, . This can be defined in many ways. One way is to define as the -coordinate of the point on the unit circle in the plane which makes an angle of radians with the positive direction of the -axis, see figure .     A definition of   (for accessibility)     Range\/Image   The range or image of a function is the subset of the co-domain consisting of the values of , i.e.     When discussing particular functions it is often the case that the domain and co-domain will not be explicitly mentioned. The domain for the function should be clear from the context, i.e. to what set of arguments is the function intended to apply. The precise description of the co-domain is a bit trickier as the choice of the co-domain is somewhat arbitrary as long as it contains the image of the function. However for some properties and operation such as surjectivity and composition some consideration will need to be given to the appropriate co-domain of the function.   Injective\/One-to-one   A function is injective if and only if no two elements from the domain get mapped to the same value in the co-domain . This condition can be expressed formally as: A more informal, but descriptive, term for this property is to say that such a function is one-to-one .      A function is surjective if and only if every element of the domain occurs as a value of . Put more formally this condition is: A more informal, but descriptive, term for this property is to say that such a function is onto .    These last two properties can often depend on the exact choice of the domain and co-domain, as the following example shows.    The function defined by is both injective and surjective, i.e. bijective.  However the function defined by is neither injective nor surjective. Since , is not injective and the fact that for all , means that there is no for which , and so is not surjective.      A function is bijective if and only if it is both injective and surjective.    "
},
{
  "id": "def-function",
  "level": "2",
  "url": "sec-functions-defs.html#def-function",
  "type": "Definition",
  "number": "4.1.1",
  "title": "Function.",
  "body": " Function   A function  from a set to a set is a rule which assigns elements of the set to elements of . It must do this in such a way that to each element of there is one and only one element of associated to it.  This condition is sometimes referred to as saying that functions are single-valued .   "
},
{
  "id": "def-domain-codomain",
  "level": "2",
  "url": "sec-functions-defs.html#def-domain-codomain",
  "type": "Definition",
  "number": "4.1.2",
  "title": "Domain, co-domain, argument, value.",
  "body": " Domain, co-domain, argument, value   We can write to denote that is a function from the set to the set . The set is called the domain of and is called the co-domain of . An element is called an argument of the function and we use to denote the associated element of , called the value of the function at the argument .  Note that there is no requirement that all the elements of the co-domain occur as values of the function but there is a requirement that a value is defined for every element\/argument from the domain of .   "
},
{
  "id": "sec-functions-defs-4",
  "level": "2",
  "url": "sec-functions-defs.html#sec-functions-defs-4",
  "type": "Example",
  "number": "4.1.3",
  "title": "",
  "body": "  The square root function is the function from the domain of positive real numbers to the co-domain , defined by the formula    "
},
{
  "id": "sec-functions-defs-5",
  "level": "2",
  "url": "sec-functions-defs.html#sec-functions-defs-5",
  "type": "Example",
  "number": "4.1.4",
  "title": "",
  "body": "  The trigonometric sine function, . This can be defined in many ways. One way is to define as the -coordinate of the point on the unit circle in the plane which makes an angle of radians with the positive direction of the -axis, see figure .   "
},
{
  "id": "functions-sin",
  "level": "2",
  "url": "sec-functions-defs.html#functions-sin",
  "type": "Figure",
  "number": "4.1.5",
  "title": "",
  "body": " A definition of   (for accessibility)   "
},
{
  "id": "def-functions-range",
  "level": "2",
  "url": "sec-functions-defs.html#def-functions-range",
  "type": "Definition",
  "number": "4.1.6",
  "title": "Range\/Image.",
  "body": " Range\/Image   The range or image of a function is the subset of the co-domain consisting of the values of , i.e.    "
},
{
  "id": "def-functions-injective",
  "level": "2",
  "url": "sec-functions-defs.html#def-functions-injective",
  "type": "Definition",
  "number": "4.1.7",
  "title": "Injective\/One-to-one.",
  "body": " Injective\/One-to-one   A function is injective if and only if no two elements from the domain get mapped to the same value in the co-domain . This condition can be expressed formally as: A more informal, but descriptive, term for this property is to say that such a function is one-to-one .   "
},
{
  "id": "def-functions-surjective",
  "level": "2",
  "url": "sec-functions-defs.html#def-functions-surjective",
  "type": "Definition",
  "number": "4.1.8",
  "title": "",
  "body": "  A function is surjective if and only if every element of the domain occurs as a value of . Put more formally this condition is: A more informal, but descriptive, term for this property is to say that such a function is onto .   "
},
{
  "id": "sec-functions-defs-12",
  "level": "2",
  "url": "sec-functions-defs.html#sec-functions-defs-12",
  "type": "Example",
  "number": "4.1.9",
  "title": "",
  "body": "  The function defined by is both injective and surjective, i.e. bijective.  However the function defined by is neither injective nor surjective. Since , is not injective and the fact that for all , means that there is no for which , and so is not surjective.   "
},
{
  "id": "def-functions-bijective",
  "level": "2",
  "url": "sec-functions-defs.html#def-functions-bijective",
  "type": "Definition",
  "number": "4.1.10",
  "title": "",
  "body": "  A function is bijective if and only if it is both injective and surjective.   "
},
{
  "id": "sec-functions-real",
  "level": "1",
  "url": "sec-functions-real.html",
  "type": "Section",
  "number": "4.2",
  "title": "Real valued functions",
  "body": " Real valued functions  A lot of the time the functions we encounter in mathematics are real-valued , i.e. functions whose domain and co-domain are subsets of the real numbers .   Algebra of real-valued functions  Using the familiar operations of the real numbers we can define associated operations amongst real-valued functions. We want to stress here the consideration of functions as mathematical objects in their own right with operations defined on them.   Addition   Given two real-valued functions and with the same domain we can defined a new function , called the sum of and , on this domain using the formula      Scalar multiplication   Let be a real-valued function and . Then we can form a new function , which has the same domain as , and is defined by the formula      Multiplication   Let and be two real-valued functions with the same domain. Then we can form the new product function , on the same domain, defined by the formula      Reciprocal   Let be a real-valued function that never takes the value zero. Then we can form the new reciprocal function , on the same domain as , defined by the formula     Note that we do not like to use the notation for the reciprocal function as this is normally reserved for the inverse function of , see later.    Composition and inverse  Composing functions is the process of applying functions in sequence, one after the other. You will see it occurring in all areas of mathematics. It is a fundamental mathematical concept and we can study it even before admitting any notion of number or measurement etc. It will play an important role in our study of groups in the next chapter.   Composition    and be two functions (note that the co-domain of is also the domain of ). Then we can form a new function defined by the formula   We can refer to as  composed with  , or more informally,  after  .      Consider the real-valued functions and defined by the formulas Then we can find formulas defining the compositions as follows and     Note that the formulas for the two compositions we found in this example are different. In general, even when both compositions are defined, composition is not commutative, i.e. although in special cases they may be equal.    Consider the real-valued functions defined by the formulas Obtain formulas for each of the following compositions,     ,     ,     ,     ,     ,     .       Identity function   The identity function on the domain is the function defined by the formula   We shall speak of the identity function in different contexts without necessarily specifying the domain. The domain can always be determined from the specific context. The identity function has the property that when composed with another function, it leaves the other function unchanged, i.e.     Under certain conditions, the effect of a function can be reversed, as in the following definition.   Inverse function   Let be a function that is bijective, i.e. is injective and surjective. Then there exits a function called the inverse of , which has the property that Or in other words, and       Given a function defined by a formula it is often possible to obtain the formula for the inverse function (if it exists). Suppose that the real-valued function is defined by the formula We form the equation and adjust it so that becomes the subject of the equation, which is This now gives us the correct formula for the inverse function, , which is defined by     In terms of graphs, there is a nice relationship between the graph of a real-valued function and that of its inverse. The graph of the inverse function can be obtained by reflecting the graph of the original function in the diagonal line in the -plane defined by . This has the effect of inverting the relationship between the domain and co-domain.    Figure shows the graphs of the square function defined by and square root function defined by , along with the dotted line showing the axis of reflection .     The square function and its inverse   (for accessibility)    The next result relates the inverse of the composition of two functions to the compositions of their inverses. It should remind you of a similar result about matrix inverses.   Inverse of compositions   Suppose that and are two bijective functions. Then the composition is also bijective and      "
},
{
  "id": "def-functions-addition",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-addition",
  "type": "Definition",
  "number": "4.2.1",
  "title": "Addition.",
  "body": " Addition   Given two real-valued functions and with the same domain we can defined a new function , called the sum of and , on this domain using the formula    "
},
{
  "id": "def-functions-scalar-mult",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-scalar-mult",
  "type": "Definition",
  "number": "4.2.2",
  "title": "Scalar multiplication.",
  "body": " Scalar multiplication   Let be a real-valued function and . Then we can form a new function , which has the same domain as , and is defined by the formula    "
},
{
  "id": "def-functions-multiplication",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-multiplication",
  "type": "Definition",
  "number": "4.2.3",
  "title": "Multiplication.",
  "body": " Multiplication   Let and be two real-valued functions with the same domain. Then we can form the new product function , on the same domain, defined by the formula    "
},
{
  "id": "def-functions-reciprocal",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-reciprocal",
  "type": "Definition",
  "number": "4.2.4",
  "title": "Reciprocal.",
  "body": " Reciprocal   Let be a real-valued function that never takes the value zero. Then we can form the new reciprocal function , on the same domain as , defined by the formula    "
},
{
  "id": "def-functions-composition",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-composition",
  "type": "Definition",
  "number": "4.2.5",
  "title": "Composition.",
  "body": " Composition    and be two functions (note that the co-domain of is also the domain of ). Then we can form a new function defined by the formula   We can refer to as  composed with  , or more informally,  after  .   "
},
{
  "id": "sec-functions-real-4-4",
  "level": "2",
  "url": "sec-functions-real.html#sec-functions-real-4-4",
  "type": "Example",
  "number": "4.2.6",
  "title": "",
  "body": "  Consider the real-valued functions and defined by the formulas Then we can find formulas defining the compositions as follows and    "
},
{
  "id": "sec-functions-real-4-6",
  "level": "2",
  "url": "sec-functions-real.html#sec-functions-real-4-6",
  "type": "Example",
  "number": "4.2.7",
  "title": "",
  "body": "  Consider the real-valued functions defined by the formulas Obtain formulas for each of the following compositions,     ,     ,     ,     ,     ,     .     "
},
{
  "id": "def-functions-identity",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-identity",
  "type": "Definition",
  "number": "4.2.8",
  "title": "Identity function.",
  "body": " Identity function   The identity function on the domain is the function defined by the formula   We shall speak of the identity function in different contexts without necessarily specifying the domain. The domain can always be determined from the specific context. The identity function has the property that when composed with another function, it leaves the other function unchanged, i.e.    "
},
{
  "id": "def-functions-inverse",
  "level": "2",
  "url": "sec-functions-real.html#def-functions-inverse",
  "type": "Definition",
  "number": "4.2.9",
  "title": "Inverse function.",
  "body": " Inverse function   Let be a function that is bijective, i.e. is injective and surjective. Then there exits a function called the inverse of , which has the property that Or in other words, and    "
},
{
  "id": "sec-functions-real-4-10",
  "level": "2",
  "url": "sec-functions-real.html#sec-functions-real-4-10",
  "type": "Example",
  "number": "4.2.10",
  "title": "",
  "body": "  Given a function defined by a formula it is often possible to obtain the formula for the inverse function (if it exists). Suppose that the real-valued function is defined by the formula We form the equation and adjust it so that becomes the subject of the equation, which is This now gives us the correct formula for the inverse function, , which is defined by    "
},
{
  "id": "sec-functions-real-4-12",
  "level": "2",
  "url": "sec-functions-real.html#sec-functions-real-4-12",
  "type": "Example",
  "number": "4.2.11",
  "title": "",
  "body": "  Figure shows the graphs of the square function defined by and square root function defined by , along with the dotted line showing the axis of reflection .   "
},
{
  "id": "functions-inverse",
  "level": "2",
  "url": "sec-functions-real.html#functions-inverse",
  "type": "Figure",
  "number": "4.2.12",
  "title": "",
  "body": " The square function and its inverse   (for accessibility)   "
},
{
  "id": "thm-functions-inverse-of-composition",
  "level": "2",
  "url": "sec-functions-real.html#thm-functions-inverse-of-composition",
  "type": "Theorem",
  "number": "4.2.13",
  "title": "Inverse of compositions.",
  "body": " Inverse of compositions   Suppose that and are two bijective functions. Then the composition is also bijective and    "
},
{
  "id": "sec-functions-partials",
  "level": "1",
  "url": "sec-functions-partials.html",
  "type": "Section",
  "number": "4.3",
  "title": "Rational functions and their partial fraction expansions",
  "body": " Rational functions and their partial fraction expansions  Rational functions are those functions that are quotients of polynomial functions. So a rational function , is a real-valued function of the form where the functions and are polynomials.  The treatment of rational functions (for instance when integrating them) is often made easier by re-expressing them in terms of partial fractions. This is a technique for expressing a rational function as a sum of rational functions of a very simple type. An example of a partial fraction expansion of a rational function is: the final form is called the partial fraction expansion of the original rational function. The partial fractions technique relies on the following fact about polynomials with real coefficients.   Polynomial factorization   Let be a polynomial with real coefficients and leading coefficient 1, i.e. Then factorizes into a product of polynomial factors with real coefficients, each of which is either a linear factor of the form , where and or a quadratic factor of the form , where and . A factor corresponds to a real root of of multiplicity and a quadratic type factor corresponds to a pair of complex conjugate roots of of multiplicity .    Omitted.     The General Method  So suppose that is a rational function. To find the partial fraction expansion we first factorize in the way described by the above theorem. For each factor of the form of we include the terms in the partial fraction expansion. The real numbers will be determined later.  For each factor of the form of we include the terms in the partial fraction expansion. The real numbers will be determined later.  If the degree of the numerator polynomial equals or exceeds the degree of the denominator polynomial by , where then we include the terms in the partial fraction expansion, the numbers to be determined.  Following these steps will give you the partial fraction expansion for . To determine the values of the unknown coefficients we multiply both sides of the partial fraction expansion by which will have the effect of removing all denominators from the expression (remember that each of the denominators of the partial fraction expansion is a factor of the polynomial ). This will leave us with an equation of polynomials involving the undetermined coefficients. We can determine the values of these coefficients now by equating coefficients of equal powers of from both sides of the equation. (Remember that two polynomials are equal if and only if their corresponding coefficients are equal).     An example with only simple factors in the denominator.  Find the partial fraction expansion of .     Here we have factorized the denominator and formed the partial fraction expansion. To determine the partial fraction expansion we multiply both sides by to get . Equating coefficients from both sides of the polynomial gives us the simultaneous equations . Solving these equations leads to the solution So the partial fraction expansion of our original rational function is       An example with a quadratic type factor in the denominator.  Find the partial fraction expansion of      Multiplying across by gives Multiplying out the right hand side and then equating coefficients of the two polynomials leads to the values And so the partial fraction expansion is     "
},
{
  "id": "thm-functions-polynomials",
  "level": "2",
  "url": "sec-functions-partials.html#thm-functions-polynomials",
  "type": "Theorem",
  "number": "4.3.1",
  "title": "Polynomial factorization.",
  "body": " Polynomial factorization   Let be a polynomial with real coefficients and leading coefficient 1, i.e. Then factorizes into a product of polynomial factors with real coefficients, each of which is either a linear factor of the form , where and or a quadratic factor of the form , where and . A factor corresponds to a real root of of multiplicity and a quadratic type factor corresponds to a pair of complex conjugate roots of of multiplicity .    Omitted.   "
},
{
  "id": "sec-functions-partials-6",
  "level": "2",
  "url": "sec-functions-partials.html#sec-functions-partials-6",
  "type": "Example",
  "number": "4.3.2",
  "title": "",
  "body": "  An example with only simple factors in the denominator.  Find the partial fraction expansion of .     Here we have factorized the denominator and formed the partial fraction expansion. To determine the partial fraction expansion we multiply both sides by to get . Equating coefficients from both sides of the polynomial gives us the simultaneous equations . Solving these equations leads to the solution So the partial fraction expansion of our original rational function is    "
},
{
  "id": "sec-functions-partials-7",
  "level": "2",
  "url": "sec-functions-partials.html#sec-functions-partials-7",
  "type": "Example",
  "number": "4.3.3",
  "title": "",
  "body": "  An example with a quadratic type factor in the denominator.  Find the partial fraction expansion of      Multiplying across by gives Multiplying out the right hand side and then equating coefficients of the two polynomials leads to the values And so the partial fraction expansion is    "
},
{
  "id": "sec-functions-exercises",
  "level": "1",
  "url": "sec-functions-exercises.html",
  "type": "Section",
  "number": "4.4",
  "title": "Exercises",
  "body": " Exercises    Consider the functions defined by , and . Give a defining formula for the following functions                     Let , , Exp and One denote the functions defined by , , and . Consider the functions and defined by Express and as suitable compositions of combinations of the functions , and Exp.    Consider the function defined by the following formulae: What are appropriate domains and co-domains for these functions? Find formulae for their inverses and state the domains and co-domains of these new functions.    Let the functions be defined by Find the formula for the function , stating its domain and co-domain.    Let the functions and be defined by Find the definitions of the functions and and confirm that in this case.    Obtain partial fraction expansions of the following rational functions                     "
},
{
  "id": "sec-diff-function-limits",
  "level": "1",
  "url": "sec-diff-function-limits.html",
  "type": "Section",
  "number": "5.1",
  "title": "Limiting values of functions",
  "body": " Limiting values of functions  We have met the concept of a limit in the context of sequences and series. The concept is also useful when discussing real-valued functions. Let and be two real numbers. Informally we say that the function tends to the limit as tends to if the value gets closer and closer to as gets closer and closer to . We can represent this symbolically as which we read as the limit, as tends to , of is equal to . Alternatively we can write which we read as tends to as tends to .  Notice that this description makes no reference to the actual value (if any) of the function at . The concept of limit only refers to the behaviour of as it approaches some limiting point .   Discontinuous behaviour of a function at .   (for accessibility)    This definition is not sufficiently rigorous though. For instance, as the diagram in figure illustrates, a function may have different limits depending on the direction from which approaches .  If this situation arises then we can refer separately to the two different limits as follows. The limit of as tends to from the left is written as and the limit of as tends to from the right is written as   Although it is not an element of the real numbers we can admit the concept of infinity ( ) into this definition as it will allow us to describe the behavior of functions in the following way. If a function grows without bound as approaches then we can write For example and If the values of a function approach some limit as the argument gets larger and larger then we could write For example and    The function .   (for accessibility)    These limiting values of the function can be appreciated from its graph shown in figure .  To calculate and work with limiting values of functions we can use the standard techniques that we introduced when dealing with limits of sequences and series. We have the following theorem   Algebra of limits for function values   Let and suppose that and , then . For the last quotient case we would need the additional assumption that and that is non-zero in some interval around .    Of particular use is l’Hopital’s rule. This is used to evaluate the limit, , of a quotient of functions and . Sometimes these limits can not be evaluated because it works out to some indeterminant form, i.e . In these cases we can differentiate both functions and then look at the limit of the resulting quotient. If this new limit exists then the rule says that it is equal to the original limit.   l'Hopital's rule   If or then providing the limit exists where and are the derivatives of and .    It may be necessary to apply l'Hopital's rule a number of times (i.e. taking second or third derivatives etc) in order to convert the original indeterminate limit into a determinate one.   The following examples illustrate the use of these techniques.                                   "
},
{
  "id": "diff-discon",
  "level": "2",
  "url": "sec-diff-function-limits.html#diff-discon",
  "type": "Figure",
  "number": "5.1.1",
  "title": "",
  "body": " Discontinuous behaviour of a function at .   (for accessibility)   "
},
{
  "id": "diff-one-over-x",
  "level": "2",
  "url": "sec-diff-function-limits.html#diff-one-over-x",
  "type": "Figure",
  "number": "5.1.2",
  "title": "",
  "body": " The function .   (for accessibility)   "
},
{
  "id": "thm-diff-algebra",
  "level": "2",
  "url": "sec-diff-function-limits.html#thm-diff-algebra",
  "type": "Theorem",
  "number": "5.1.3",
  "title": "Algebra of limits for function values.",
  "body": " Algebra of limits for function values   Let and suppose that and , then . For the last quotient case we would need the additional assumption that and that is non-zero in some interval around .   "
},
{
  "id": "thm-diff-lhopital",
  "level": "2",
  "url": "sec-diff-function-limits.html#thm-diff-lhopital",
  "type": "Theorem",
  "number": "5.1.4",
  "title": "l’Hopital’s rule.",
  "body": " l'Hopital's rule   If or then providing the limit exists where and are the derivatives of and .   "
},
{
  "id": "sec-diff-function-limits-15",
  "level": "2",
  "url": "sec-diff-function-limits.html#sec-diff-function-limits-15",
  "type": "Example",
  "number": "5.1.5",
  "title": "",
  "body": " The following examples illustrate the use of these techniques.                                  "
},
{
  "id": "sec-diff-continuity",
  "level": "1",
  "url": "sec-diff-continuity.html",
  "type": "Section",
  "number": "5.2",
  "title": "Continuity",
  "body": " Continuity  In the previous section we made the point that the limiting value, , of the function does not depend on the actual value, , of at the limiting point . However it is an important feature (continuity) of a function when the limiting value actually equals the value at the limiting point. We give the following informal definition for continuity.   Continuity   The function is continuous at the point if     If is continuous at all points of its domain then we say that is a continuous function . A function that is not continuous is called non-continuous .  If this definition is not satisfied at a point then we say that the function has a discontinuity at .  Functions can be discontinuous in a number of different ways. For instance the left and right hand limits may differ at a point as we saw earlier. Another type of discontinuity is the rapidly oscillating behaviour near of the function seen in figure .   The graph of nearr .   (for accessibility)    Note that the plotting program struggles to represent the behavior accurately at here. The point is that the limit does not exist so even if the function were to be given a definition at it could never be continuous there.  The continuity property is preserved by the usual operations on functions, as described in the following theorems.   Continuity of sums, products and quotients   Suppose that functions and are both continuous at a point , then for any the linear combination function is also continuous at . Also the product function will be continuous at as well as the quotient function provided that is non-zero in some surrounding interval of .     Continuity of composition   Suppose that and are two functions whose domains and co-domains are such that the composition function can be defined. If is continuous at a point and is continuous at the point then the composition function is continuous at .    The definition of continuity (and limiting values of functions) that we have given do lack rigor in that they rely on the notion of getting closer and closer to .....  which we have not given a complete description of. A fully detailed rigorous treatment of continuity is the subject of mathematical analysis and is not possible within the scope of this unit. However we can give a taste of it by looking at the formal definition of continuity and how it is used to prove one of the cases of the above theorem.   Formal definition of continuity   The function is continuous at the point if and only if for all there exists such that if then . In formal symbolic terms this becomes: is continuous at if and only if the following statement holds      is useful for picturing the role of the variables and in the definition of continuity.   Illustrating the parameters in the formal definition.   (for accessibility)    Using this definition we can give rigorous proofs of the continuity theorems above. You will see a lot of similarity in the arguments here and the proofs of the similar properties of convergence of sequences. Those previous arguments are adapted to the new context and where -arguments take the place of the -arguments.  Proof of  First we prove that continuity is preserved by linear combinations. We assume additionally that . Let be given. There exists such that for all we have , and for all we have .  Let and then for all we have Therefore the definition is satisfied and the linear combination is continuous at as required.  Next we prove that continuity is preserved by products. Let be given. By continuity there exist such that for all we have and we have .  Letting and then for all we have Therefore the definition is satisfied and the product is continuous at as required.  The proof that quotients preserve continuity is again similar to the case for convergence of sequences. The details are left as an exercise for the reader.    Proof of   Proof. The conditions of the theorem are illustrated in figure . There we see illustrated three copies of the real number line with the action of the functions from left to right with going first and then applied to the result of .   The composition function .   The composition function    Let be given. As is continuous at there exists a radius such that for all we have . But since is continuous at there exists a radius such that for all we have .  Combining these two gives us the required result, namely that for all we have , i.e. the composition is continuous at .    Importance of continuity  Mathematicians sometimes talk of a concept like continuity as describing the well-behaved nature of certain functions . So a well-behaved function is one that has nice reasonable properties, properties usually enjoyed by the real physical properties of the processes that we are using the functions to model for instance. A badly-behaved function might be one that has no discernable reasonable properties or interpretation, such as some kind of random association of real numbers to other real numbers (though such things and their properties might still be of great mathematical interest!).  The concept of continuity generalizes to functions between lots of other kinds of mathematical space, such as say functions from , where are positive integers. These are functions between different dimensional Euclidean geometric Euclidean spaces. Or perhaps functions between different Riemannian manifolds. A Riemannian manifold generalization of Euclidean space, i.e. a space which has a different kind of curved geometry rather than the flat geometry of Euclidean spaces. We can even study the concept of continuity for functions, and distance like measures, on spaces that have no kind of immediate intuitive geometric interpretation for us. Such topics are explored in the subject areas of general topology and metric spaces .  An example of continuity embodying the notion of well-behaved function we can consider the Intermediate Value Theorem which is illustrated in figure .   The Intermediate Value Theorem.   The intermediate value theorem     Intermediate Value Theorem   Let be a function defined on and continuous at all points in the closed interval . Suppose that . Then for any number between and , there exists a number such that .    The proof of this theorem makes use of the completeness or least upper-bound property of the real numbers and can be viewed as an embodiment of that property   "
},
{
  "id": "def-diff-continuity",
  "level": "2",
  "url": "sec-diff-continuity.html#def-diff-continuity",
  "type": "Definition",
  "number": "5.2.1",
  "title": "Continuity.",
  "body": " Continuity   The function is continuous at the point if    "
},
{
  "id": "diff-sin1overx",
  "level": "2",
  "url": "sec-diff-continuity.html#diff-sin1overx",
  "type": "Figure",
  "number": "5.2.2",
  "title": "",
  "body": " The graph of nearr .   (for accessibility)   "
},
{
  "id": "thm-diff-cont-algebra",
  "level": "2",
  "url": "sec-diff-continuity.html#thm-diff-cont-algebra",
  "type": "Theorem",
  "number": "5.2.3",
  "title": "Continuity of sums, products and quotients.",
  "body": " Continuity of sums, products and quotients   Suppose that functions and are both continuous at a point , then for any the linear combination function is also continuous at . Also the product function will be continuous at as well as the quotient function provided that is non-zero in some surrounding interval of .   "
},
{
  "id": "thm-diff-cont-comp",
  "level": "2",
  "url": "sec-diff-continuity.html#thm-diff-cont-comp",
  "type": "Theorem",
  "number": "5.2.4",
  "title": "Continuity of composition.",
  "body": " Continuity of composition   Suppose that and are two functions whose domains and co-domains are such that the composition function can be defined. If is continuous at a point and is continuous at the point then the composition function is continuous at .   "
},
{
  "id": "def-diff-cont-formal",
  "level": "2",
  "url": "sec-diff-continuity.html#def-diff-cont-formal",
  "type": "Definition",
  "number": "5.2.5",
  "title": "Formal definition of continuity.",
  "body": " Formal definition of continuity   The function is continuous at the point if and only if for all there exists such that if then . In formal symbolic terms this becomes: is continuous at if and only if the following statement holds    "
},
{
  "id": "formal-cont",
  "level": "2",
  "url": "sec-diff-continuity.html#formal-cont",
  "type": "Figure",
  "number": "5.2.6",
  "title": "",
  "body": " Illustrating the parameters in the formal definition.   (for accessibility)   "
},
{
  "id": "sec-diff-continuity-17",
  "level": "2",
  "url": "sec-diff-continuity.html#sec-diff-continuity-17",
  "type": "Proof",
  "number": "5.2.1",
  "title": "Proof of Theorem 5.2.3.",
  "body": "Proof of  First we prove that continuity is preserved by linear combinations. We assume additionally that . Let be given. There exists such that for all we have , and for all we have .  Let and then for all we have Therefore the definition is satisfied and the linear combination is continuous at as required.  Next we prove that continuity is preserved by products. Let be given. By continuity there exist such that for all we have and we have .  Letting and then for all we have Therefore the definition is satisfied and the product is continuous at as required.  The proof that quotients preserve continuity is again similar to the case for convergence of sequences. The details are left as an exercise for the reader.  "
},
{
  "id": "sec-diff-continuity-18",
  "level": "2",
  "url": "sec-diff-continuity.html#sec-diff-continuity-18",
  "type": "Proof",
  "number": "5.2.2",
  "title": "Proof of Theorem 5.2.4.",
  "body": " Proof of   Proof. The conditions of the theorem are illustrated in figure . There we see illustrated three copies of the real number line with the action of the functions from left to right with going first and then applied to the result of .   The composition function .   The composition function    Let be given. As is continuous at there exists a radius such that for all we have . But since is continuous at there exists a radius such that for all we have .  Combining these two gives us the required result, namely that for all we have , i.e. the composition is continuous at .  "
},
{
  "id": "intervalthm",
  "level": "2",
  "url": "sec-diff-continuity.html#intervalthm",
  "type": "Figure",
  "number": "5.2.8",
  "title": "",
  "body": " The Intermediate Value Theorem.   The intermediate value theorem   "
},
{
  "id": "thm-intervalthm",
  "level": "2",
  "url": "sec-diff-continuity.html#thm-intervalthm",
  "type": "Theorem",
  "number": "5.2.9",
  "title": "Intermediate Value Theorem.",
  "body": " Intermediate Value Theorem   Let be a function defined on and continuous at all points in the closed interval . Suppose that . Then for any number between and , there exists a number such that .   "
},
{
  "id": "sec-diff-derivative",
  "level": "1",
  "url": "sec-diff-derivative.html",
  "type": "Section",
  "number": "5.3",
  "title": "The derivative",
  "body": " The derivative  The derivative of a function is a quantity that measures the instantaneous rate of change of a function. It is defined using the notion of the limiting value of a certain quotient involving the function under consideration. This definition is motivated and explained by the following diagrams.   Towards the definition of the derivative.      As depicted in , change in value of a function is measured by the gradient of the line joining two points on the graph of .    Towards the definition of the derivative.      As the gradient describes the rate of change of at the point more accurately,    Towards the definition of the derivative.      As depicted in , in the limit as the gradient line approaches the tangent line to the graph of at the point . The tangent line to a point on the graph is a line that, in a small neighborhood of the point, only intersects the graph at that point. The slope of the tangent line is the same as the slope of the graph at that point.   Differentiable   A function is differentiable at if is continuous at and the following limit exists     If is differentiable at then the value of the limit above is called the derivative of at and can be written symbolically as or    Consider the functions and defined by and where is some constant. Find the derivatives of and at from first principles. ( from first principles means working with the above definition of the derivative in terms of limits) The function can be handled in a similar way.    As is usually the case for us, a function will be defined by a single formula in a variable say and so the derivative of at all points in its domain can be worked out in one go to give a formula in which defines the derivative function of . So given a function we can speak of its derivative (function) which when evaluated at a point give the derivative of at as defined by our earlier definition.   Higher order derivatives  Once a function has been differentiated to give the derivative it can be differentiated again to give higher derivatives      Standard derivatives  Consider the tables in and , showing the derivatives of some standard functions, along with a summary of properties of the derivative. These tables are taken from the Formula Handbook that you will have available in your summer exam.  We can find derivatives of more complex functions which are built out of standard functions by using these known derivatives along with some properties of the derivative, which we discuss in the rest of this chapter.    Derivatives of some standard functions       Derivatives of some standard functions      "
},
{
  "id": "diff1",
  "level": "2",
  "url": "sec-diff-derivative.html#diff1",
  "type": "Figure",
  "number": "5.3.1",
  "title": "",
  "body": " Towards the definition of the derivative.     "
},
{
  "id": "diff2",
  "level": "2",
  "url": "sec-diff-derivative.html#diff2",
  "type": "Figure",
  "number": "5.3.2",
  "title": "",
  "body": " Towards the definition of the derivative.     "
},
{
  "id": "diff3",
  "level": "2",
  "url": "sec-diff-derivative.html#diff3",
  "type": "Figure",
  "number": "5.3.3",
  "title": "",
  "body": " Towards the definition of the derivative.     "
},
{
  "id": "thm-differentiable",
  "level": "2",
  "url": "sec-diff-derivative.html#thm-differentiable",
  "type": "Theorem",
  "number": "5.3.4",
  "title": "Differentiable.",
  "body": " Differentiable   A function is differentiable at if is continuous at and the following limit exists    "
},
{
  "id": "sec-diff-derivative-11",
  "level": "2",
  "url": "sec-diff-derivative.html#sec-diff-derivative-11",
  "type": "Example",
  "number": "5.3.5",
  "title": "",
  "body": " Consider the functions and defined by and where is some constant. Find the derivatives of and at from first principles. ( from first principles means working with the above definition of the derivative in terms of limits) The function can be handled in a similar way.   "
},
{
  "id": "table01",
  "level": "2",
  "url": "sec-diff-derivative.html#table01",
  "type": "Figure",
  "number": "5.3.6",
  "title": "",
  "body": " Derivatives of some standard functions     "
},
{
  "id": "table02",
  "level": "2",
  "url": "sec-diff-derivative.html#table02",
  "type": "Figure",
  "number": "5.3.7",
  "title": "",
  "body": " Derivatives of some standard functions     "
},
{
  "id": "sec-diff-derivprops",
  "level": "1",
  "url": "sec-diff-derivprops.html",
  "type": "Section",
  "number": "5.4",
  "title": "Properties of the derivative",
  "body": " Properties of the derivative   Linearity   Consider the linear combination of functions and , where . The derivative of satisfies     This is a straightforward application of properties of the limiting process for functions. Suppose that and are both differentiable at a point . The above equations demonstrate the linearity of the derivative.     Product rule   Consider the function which is a product of the two functions and . The derivative of satisfies     Suppose that and are both differentiable at a point . This is the required result.       Find the derivative of . This is the product of the two functions whose derivatives are and so the required derivative is     Find the derivative of ....      Linear approximations and associated errors  Before moving on to consider other properties of differentiation we introduce another viewpoint on the derivative that will be needed for future proof arguments. Consider again the definition of the derivative of a function at a point in its domain. We reformulate this slightly by writing as and having the limiting process be as , as follows This suggests the existence of a function that measures the discrepancy between and the relative change quotient , defined as follows and this new function has the important convergence property We can now rearrange the definition of to give the interesting expression This equation shows the linear approximation , , to the value, of the function at a point close to , with the associated error term  . The linear approximation is the linear function (i.e. line) that best approximates the function in the region around the point . Not only does the error-term approach zero as (as we would expect) but the error term divided by , i.e. , converges to 0 as .   The linear approximation to at .      Picturing these various quantities with the aid of figure may help. It’s important to appreciate how the linear approximation gives the equation of the tangent line to the graph of at in the form of , where .  This allows us to interpret the above to give an alternative definition of the derivative as follows:   The derivative   The derivative, , is the unique number that provides the linear approximation for the value with the property that the error term has the convergence property that as .    This view of the derivative will allow us to give a rigorous proof of the chain rule. But it is also a useful to have such slightly different views of the same concept. This notion of linear approximations (and other higher-order approximations) and the behaviour of their associated error terms is important in the subject of numerical analysis .    Chain rule   Consider the composition of two functions and . Let so that . Then the derivative of satisfies or in the alternative notation, at a point we have      Proof. We suppose that the function is differentiable at the point and that is differentiable at the point . In the linear approximations view this means we have derivative quantities and and error functions and satisfying with convergence properties as and as .  Our task now is to prove the chain rule according to definition , i.e. to examine the quantity and discover the linear approximation to it, showing that the derivative has the form described by the chain rule and that the error term has the necessary convergence property. where the error term is defined by So we have established the required form for which shows the expected derivative as asserted by the chain rule. To complete the proof we have just to prove that as . This can be seen by considering the equation We can prove that by applying the algebra of limits theorem to the above, noting that as .       Differentiate .  Let so that . Then and and so     Differentiate .  Let so that . Then and and so      To complete the collection of basic properties of the derivative we need to know how to differentiate functions that are defined as quotients of other functions, i.e. how the derivative of the qutient depends on the derivatives of the numerator and denominator of the quotient. This is provided by the well-known quotient rule.   Quotient rule   If is the quotient of two functions then Or in the alternative notation     The details of the proof of the quotient rule are left as an exercise. One way to prove it is to make use of the chain rule and product rule properties that we have already established together with the following lemma.   Derivative of the reciprocal   Consider the reciprocal function defined on the non-zero reals, , by . The derivative of at a point is given by      These examples illustrate the use of the quotient rule.    Differentiate .  Let and then and . Then     Differentiate .  Let and then and . Then       Derivatives of inverse functions  There is a nice relationship between the derivative of a function and its inverse which we can appreciate from the diagram below. Shown below is the graph of the function and also the graph of the inverse function . These two graphs are related by a reflection in the line given by .   A function and its inverse.      This leads to the following relationship for the derivative of a function and its inverse     Parametric differentiation  Curves that are not graphs of functions can often be specified by a pair of equations which describe how the coordinates of a point on the curve relate to a variable . These equations are called the parametric equations for the curve and the variable is called the parameter . As the value of changes the point traces out the curve.  We can still talk of the tangent lines to these curves and using the chain rule we can work out the derivative for a parametric curve. We think of as being a function of , as well as being a function of , . Applying the chain rule in the former case gives and so which using the inverse function rule we can also write as   By carefully applying the chain and inverse function rule again we can show that      Consider the parametric curve , as shown in figure .   The parametric curve defined by , , for      Applying the parametric differentiation principle we have     If a parametric curve is described by and determine and in terms of .   and        Implicit differentiation  Suppose that a variable is a function of , i.e. , but that we are not given this functional relationship directly in the form of a formula for in terms of , but rather the function is described indirectly or implicitly by an equation involving and , such as We can use the rules (chain, product , etc) developed so far to find an expression for the derivative in such cases. When the equation describing the relationship between and is non-trivial we would expect the resulting expression for to depend on the the value of the function as well as on the variable .   Find for the function defined implicitly by the equation   We proceed by differentiating both sides of the equation with respect to and carefully using the chain rule and product rule.      Logarithmic differentiation  This refers to the technique we use to differentiate a function say where the variable appears in the power position in the formula for .    Differentiate .  To begin with we take the logarithm of both sides of the defining equation and then use the technique of implicit differentiation.    "
},
{
  "id": "thm-diff-linear",
  "level": "2",
  "url": "sec-diff-derivprops.html#thm-diff-linear",
  "type": "Theorem",
  "number": "5.4.1",
  "title": "Linearity.",
  "body": " Linearity   Consider the linear combination of functions and , where . The derivative of satisfies     This is a straightforward application of properties of the limiting process for functions. Suppose that and are both differentiable at a point . The above equations demonstrate the linearity of the derivative.   "
},
{
  "id": "thm-diff-product",
  "level": "2",
  "url": "sec-diff-derivprops.html#thm-diff-product",
  "type": "Theorem",
  "number": "5.4.2",
  "title": "Product rule.",
  "body": " Product rule   Consider the function which is a product of the two functions and . The derivative of satisfies     Suppose that and are both differentiable at a point . This is the required result.   "
},
{
  "id": "sec-diff-derivprops-4",
  "level": "2",
  "url": "sec-diff-derivprops.html#sec-diff-derivprops-4",
  "type": "Example",
  "number": "5.4.3",
  "title": "",
  "body": "   Find the derivative of . This is the product of the two functions whose derivatives are and so the required derivative is     Find the derivative of ....    "
},
{
  "id": "diff-lin-approx",
  "level": "2",
  "url": "sec-diff-derivprops.html#diff-lin-approx",
  "type": "Figure",
  "number": "5.4.4",
  "title": "",
  "body": " The linear approximation to at .     "
},
{
  "id": "def-deriv-lin-approx",
  "level": "2",
  "url": "sec-diff-derivprops.html#def-deriv-lin-approx",
  "type": "Definition",
  "number": "5.4.5",
  "title": "The derivative.",
  "body": " The derivative   The derivative, , is the unique number that provides the linear approximation for the value with the property that the error term has the convergence property that as .   "
},
{
  "id": "thm-diff-chain",
  "level": "2",
  "url": "sec-diff-derivprops.html#thm-diff-chain",
  "type": "Theorem",
  "number": "5.4.6",
  "title": "Chain rule.",
  "body": " Chain rule   Consider the composition of two functions and . Let so that . Then the derivative of satisfies or in the alternative notation, at a point we have      Proof. We suppose that the function is differentiable at the point and that is differentiable at the point . In the linear approximations view this means we have derivative quantities and and error functions and satisfying with convergence properties as and as .  Our task now is to prove the chain rule according to definition , i.e. to examine the quantity and discover the linear approximation to it, showing that the derivative has the form described by the chain rule and that the error term has the necessary convergence property. where the error term is defined by So we have established the required form for which shows the expected derivative as asserted by the chain rule. To complete the proof we have just to prove that as . This can be seen by considering the equation We can prove that by applying the algebra of limits theorem to the above, noting that as .   "
},
{
  "id": "sec-diff-derivprops-7",
  "level": "2",
  "url": "sec-diff-derivprops.html#sec-diff-derivprops-7",
  "type": "Example",
  "number": "5.4.7",
  "title": "",
  "body": "   Differentiate .  Let so that . Then and and so     Differentiate .  Let so that . Then and and so     "
},
{
  "id": "thm-diff-quotient",
  "level": "2",
  "url": "sec-diff-derivprops.html#thm-diff-quotient",
  "type": "Theorem",
  "number": "5.4.8",
  "title": "Quotient rule.",
  "body": " Quotient rule   If is the quotient of two functions then Or in the alternative notation    "
},
{
  "id": "lem-diff-recip",
  "level": "2",
  "url": "sec-diff-derivprops.html#lem-diff-recip",
  "type": "Lemma",
  "number": "5.4.9",
  "title": "Derivative of the reciprocal.",
  "body": " Derivative of the reciprocal   Consider the reciprocal function defined on the non-zero reals, , by . The derivative of at a point is given by    "
},
{
  "id": "sec-diff-derivprops-12",
  "level": "2",
  "url": "sec-diff-derivprops.html#sec-diff-derivprops-12",
  "type": "Example",
  "number": "5.4.10",
  "title": "",
  "body": " These examples illustrate the use of the quotient rule.    Differentiate .  Let and then and . Then     Differentiate .  Let and then and . Then     "
},
{
  "id": "diff-inv",
  "level": "2",
  "url": "sec-diff-derivprops.html#diff-inv",
  "type": "Figure",
  "number": "5.4.11",
  "title": "",
  "body": " A function and its inverse.     "
},
{
  "id": "sec-diff-derivprops-14-5",
  "level": "2",
  "url": "sec-diff-derivprops.html#sec-diff-derivprops-14-5",
  "type": "Example",
  "number": "5.4.12",
  "title": "",
  "body": "   Consider the parametric curve , as shown in figure .   The parametric curve defined by , , for      Applying the parametric differentiation principle we have     If a parametric curve is described by and determine and in terms of .   and     "
},
{
  "id": "sec-diff-derivprops-15-3",
  "level": "2",
  "url": "sec-diff-derivprops.html#sec-diff-derivprops-15-3",
  "type": "Example",
  "number": "5.4.14",
  "title": "",
  "body": " Find for the function defined implicitly by the equation   We proceed by differentiating both sides of the equation with respect to and carefully using the chain rule and product rule.   "
},
{
  "id": "sec-diff-derivprops-17",
  "level": "2",
  "url": "sec-diff-derivprops.html#sec-diff-derivprops-17",
  "type": "Example",
  "number": "5.4.15",
  "title": "",
  "body": " Differentiate .  To begin with we take the logarithm of both sides of the defining equation and then use the technique of implicit differentiation.   "
},
{
  "id": "sec-diff-optimization",
  "level": "1",
  "url": "sec-diff-optimization.html",
  "type": "Section",
  "number": "5.5",
  "title": "Optimization",
  "body": " Optimization   Stationary point \/ critical point   A stationary point (or critical point ) of a function is a point on the graph where the tangent to the graph has slope zero. That is, a stationary point is a solution to the equation , or .    Stationary points of functions of one variable can be of three types: a local maximum, local minimum or inflection point. See the diagrams in figures , and for illustrations of these different types.   A local minimum.       A local maximum.       A point of inflection.      Maximums and minimums are also sometimes called turning points of the function.   Classification of stationary points using derivatives  As we said a stationary point of the function is a point satisfying or in the alternative notation . The point is a    a maximum if or equivalently ,     a minimum if or equivalently ,     a point of inflection if either or ,       These examples illustrate the finding and classifying of stationary points.    Determine the turning points of the function .  The turning points are found by solving the equation This has solutions Using the second derivative test to determine the type of each turning point we see that and so and So we conclude that is a local minimum turning point and a local maximum turning point of the function .    Classify the stationary points of the function .  The equation has solutions and . Now for points close to 0 we have and therefore is a point of inflection. Check the second derivative to see that is a local minimum of the original function.     "
},
{
  "id": "def-diff-stationary",
  "level": "2",
  "url": "sec-diff-optimization.html#def-diff-stationary",
  "type": "Definition",
  "number": "5.5.1",
  "title": "Stationary point \/ critical point.",
  "body": " Stationary point \/ critical point   A stationary point (or critical point ) of a function is a point on the graph where the tangent to the graph has slope zero. That is, a stationary point is a solution to the equation , or .   "
},
{
  "id": "diff-local_min",
  "level": "2",
  "url": "sec-diff-optimization.html#diff-local_min",
  "type": "Figure",
  "number": "5.5.2",
  "title": "",
  "body": " A local minimum.     "
},
{
  "id": "diff-local_max",
  "level": "2",
  "url": "sec-diff-optimization.html#diff-local_max",
  "type": "Figure",
  "number": "5.5.3",
  "title": "",
  "body": " A local maximum.     "
},
{
  "id": "diff-inflection",
  "level": "2",
  "url": "sec-diff-optimization.html#diff-inflection",
  "type": "Figure",
  "number": "5.5.4",
  "title": "",
  "body": " A point of inflection.     "
},
{
  "id": "sec-diff-optimization-8-3",
  "level": "2",
  "url": "sec-diff-optimization.html#sec-diff-optimization-8-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "maximum minimum point of inflection "
},
{
  "id": "sec-diff-optimization-9",
  "level": "2",
  "url": "sec-diff-optimization.html#sec-diff-optimization-9",
  "type": "Example",
  "number": "5.5.5",
  "title": "",
  "body": " These examples illustrate the finding and classifying of stationary points.    Determine the turning points of the function .  The turning points are found by solving the equation This has solutions Using the second derivative test to determine the type of each turning point we see that and so and So we conclude that is a local minimum turning point and a local maximum turning point of the function .    Classify the stationary points of the function .  The equation has solutions and . Now for points close to 0 we have and therefore is a point of inflection. Check the second derivative to see that is a local minimum of the original function.    "
},
{
  "id": "sec-diff-exercises",
  "level": "1",
  "url": "sec-diff-exercises.html",
  "type": "Section",
  "number": "5.6",
  "title": "Exercises",
  "body": " Exercises    Decide if the following limits exist and if so evaluate them.                                                   Using the formal definition of continuity prove that if two functions and are both continuous at the point then so is the function .    Prove from first principles that .    Find for each of the following functions                                    Find the gradients of the following implicitly defined functions at the points indicated     at the point      at the point       Given that     and      and      and for     determine and in terms of for each parametric curve. Sketch these curves using MATLAB.    Find where .    Find where and are functions of .    Suppose that an athletics field consists of a rectangle with semi-circular ends. Determine the maximum possible area of the rectangular part of the field if the running track around the perimeter of the whole field is to have a length of exactly 400m.         Determine the dimensions of a cylindrical food tin of volume 330ml that has minimum surface area.    Of all the rectangles having a particular area, which one has the smallest perimeter?    Of all the rectangles having a particular perimeter, which one has the greatest area?    A box with a square base and no top is to have a volume of 3 . Find the dimensions of the box which uses the least amount of material in its construction.    Suppose that a rectangle has two corners lying on the -axis and the other two lying on the parabola . Find such a rectangle with maximal area.    What is the largest rectangle one can inscribe in a circle? That is, find the rectangle of largest area that can fit inside the circle of radius .    Consider a river that is 0.5 miles wide and runs in a straight line for the purposes of this problem. A pipeline is to be laid across this river and run to a point 3 miles downstream on the opposite bank. Laying pipe under the water is expensive, in fact more expensive per mile than laying pipe on dry land. How should the pipeline be lain across the river in order to minimize the total cost.    "
},
{
  "id": "sec-int-intro",
  "level": "1",
  "url": "sec-int-intro.html",
  "type": "Section",
  "number": "6.1",
  "title": "Introduction",
  "body": " Introduction  In this module we shall be initially discussing two different concepts that go under the banner of integration . Initially they will seem unrelated, but then they will be unified through the important result of, The Fundamental Theorem of Calculus .  The first concept is integration as the process of anti-differentiation , i.e. an inverse operation that undoes the effect of differentiation in a way. For example, consider the function which has derivative . We will want to say that an anti-derivative of a function is the function .  The second concept is integration as the process of summing up or recording the total accumulated value of a function across some interval or sub-domain of the real numbers. This will give the area beneath the curve of a function and will be known as the definite integral of the function over that interval.  These two concepts will be later unified and shown to be intimately connected through The Fundamental Theorem of Calculus .  "
},
{
  "id": "sec-int-anti",
  "level": "1",
  "url": "sec-int-anti.html",
  "type": "Section",
  "number": "6.2",
  "title": "The anti-derivative",
  "body": " The anti-derivative   Anti-derivative   An anti-derivative of a function a function is any function that satisfies   We can use the notation to denote such a function, calling it an indefinite integral of .     The function is an anti-derivative for the function . And so is the function , in fact, so is any function , where is any real constant.     Suppose that are two anti-derivatives of a function on , then and differ by a constant, i.e. there exists such that     This relationship between different anti-derivatives of the same function is depicted in .   Two anti-derivatives of the same function.   Two anti-derivatives of the same function.    Using this concept of anti-differentiation we can gather together some key properties that it will satisfy, along with some anti-derivatives of common functions.     We will return to indefinite integration after we have the concept of the definite integral.  "
},
{
  "id": "def-antideriv",
  "level": "2",
  "url": "sec-int-anti.html#def-antideriv",
  "type": "Definition",
  "number": "6.2.1",
  "title": "Anti-derivative.",
  "body": " Anti-derivative   An anti-derivative of a function a function is any function that satisfies   We can use the notation to denote such a function, calling it an indefinite integral of .   "
},
{
  "id": "sec-int-anti-3",
  "level": "2",
  "url": "sec-int-anti.html#sec-int-anti-3",
  "type": "Example",
  "number": "6.2.2",
  "title": "",
  "body": " The function is an anti-derivative for the function . And so is the function , in fact, so is any function , where is any real constant.  "
},
{
  "id": "thm-int-antidivs",
  "level": "2",
  "url": "sec-int-anti.html#thm-int-antidivs",
  "type": "Theorem",
  "number": "6.2.3",
  "title": "",
  "body": "  Suppose that are two anti-derivatives of a function on , then and differ by a constant, i.e. there exists such that    "
},
{
  "id": "fig-antiderivs",
  "level": "2",
  "url": "sec-int-anti.html#fig-antiderivs",
  "type": "Figure",
  "number": "6.2.4",
  "title": "",
  "body": " Two anti-derivatives of the same function.   Two anti-derivatives of the same function.   "
},
{
  "id": "sec-defint",
  "level": "1",
  "url": "sec-defint.html",
  "type": "Section",
  "number": "6.3",
  "title": "The definite integral",
  "body": " The definite integral   A motivating example  Consider an object travelling with constant velocity , starting at , and ending at . Then the displacement, , (the total distance travelled) of the object will be given by  Key idea: products like this can often be conceived geometrically as areas as in . The total displacement can be thought of as the accumulated velocity over the time period, or the continuos summation of all the velocity over the time period.   The displacement .   The rectangular displacement area.    Then we can extend this concept to situations with changing velocity. The displacement will still correspond to the accumulated area, i.e. the area between the velocity curve and the axis. However regions where the velocity becomes negative, i.e. turns in the opposite direction, will have to be counted as a negative contribution to the area\/displacement. This is depicted in figure FIGURE where the positive areas are shaded yellow and the ngative areas shaded red.   The displacement .   Displacement as area with postive and negative contributions.      Definite integral and Riemann integration    Let . For a continuous function defined on a closed interval of the real numbers, the definite integral of over the interval is defined to be the total signed area lying between the graph of the function and the -axis. That is, regions where is positive will contribute positively to the toal area, and regions where is negative will contribute negatively to the total area. The following notation is used for this definite integral     We are now faced with a general problem. Given a variable function , how do we actually compute the definite integral ? For certain nice functions we might be able to use known geometric results for the areas of rectangles, triangles, circles etc, to evaluate such integrals. But that does not cover most functions. For instance, what is the definite integral of the function for instance? Thankfully we have a systematic way of defining the definite integral via a limit of a sequence of approximations to the total signed area underneath the graph. This method is known as the Riemann integral .   Key idea:  The key idea behind Riemann inegration is to construct an approximation for the definite integral consisting of a collection of rectangles that span the interval and whose heights come up to meet the graph of the function. See for a sketch of such a situation.   Rectangles approximating the definite integral.   Rectangles approximating the definite integral    In the figure we can see how the sum of the areas of the rectangles is an approximation to the area underneath the curve, i.e. to the definite integral. However it is not exact as due to the fluctuating value of the function there are places where the rectangles poke out above the function (shaded green) and places where the rectangles fail to cover all the space beneath the curve (shaded red). However if we allowed outselves to use more and thinnner rectangles, then these over and under estimations would be reduced. And perhaps if we took the limit as the number of rectangles tended to and their widths tended to then, in the limit, we may capture the value of the definite integral exactly.  This is the idea behind Riemann integration. With the following definitions we set up the necessary notation and terminology to be able to formally define the Riemann integral.     Let . A partition of an interval is a finite sequence of numbers , with and for all , .  So a partition divides the interval up into sub-intervals .     Riemann integral      Let , and let be a partition of the interval .    Let denote the length of the sub-interval.    Let denote a representative point from the sub-interval, i.e. .    Let be the maximum width of the sub-intervals.     The Riemann integral definition of the definite integral is then     It pays to take the time to study this definition and appreciate how it is the limit of the sum of the areas of rectangles underneath the curve, the limit being taken as both the number of rectangles tends to infinity and the maximum width of those rectangles tends to zero.  This is a very important definition and will allow use both   compute the definite integrals of various functions,    prove results about the definite integral concept itself, such as the Fundamental Theorem of Calculus.     When computing Riemann integrals of polynomials we will often need to make use of various summation formulae for consecutive powers of integers, such as                     Let . Use the Riemann integral to compute the definite integral, ,     See lecture.      Use the Riemann integral to compute the definite integral ,     See lecture.     "
},
{
  "id": "fig-rect",
  "level": "2",
  "url": "sec-defint.html#fig-rect",
  "type": "Figure",
  "number": "6.3.1",
  "title": "",
  "body": " The displacement .   The rectangular displacement area.   "
},
{
  "id": "fig-undulating",
  "level": "2",
  "url": "sec-defint.html#fig-undulating",
  "type": "Figure",
  "number": "6.3.2",
  "title": "",
  "body": " The displacement .   Displacement as area with postive and negative contributions.   "
},
{
  "id": "def-defint-defint",
  "level": "2",
  "url": "sec-defint.html#def-defint-defint",
  "type": "Definition",
  "number": "6.3.3",
  "title": "",
  "body": "  Let . For a continuous function defined on a closed interval of the real numbers, the definite integral of over the interval is defined to be the total signed area lying between the graph of the function and the -axis. That is, regions where is positive will contribute positively to the toal area, and regions where is negative will contribute negatively to the total area. The following notation is used for this definite integral    "
},
{
  "id": "fig-riemann",
  "level": "2",
  "url": "sec-defint.html#fig-riemann",
  "type": "Figure",
  "number": "6.3.4",
  "title": "",
  "body": " Rectangles approximating the definite integral.   Rectangles approximating the definite integral   "
},
{
  "id": "def-defint-partition",
  "level": "2",
  "url": "sec-defint.html#def-defint-partition",
  "type": "Definition",
  "number": "6.3.5",
  "title": "",
  "body": "  Let . A partition of an interval is a finite sequence of numbers , with and for all , .  So a partition divides the interval up into sub-intervals .   "
},
{
  "id": "def-defint-riemannint",
  "level": "2",
  "url": "sec-defint.html#def-defint-riemannint",
  "type": "Definition",
  "number": "6.3.6",
  "title": "Riemann integral.",
  "body": " Riemann integral      Let , and let be a partition of the interval .    Let denote the length of the sub-interval.    Let denote a representative point from the sub-interval, i.e. .    Let be the maximum width of the sub-intervals.     The Riemann integral definition of the definite integral is then    "
},
{
  "id": "subsec-defint-riemann-10",
  "level": "2",
  "url": "sec-defint.html#subsec-defint-riemann-10",
  "type": "Example",
  "number": "6.3.7",
  "title": "",
  "body": "  Let . Use the Riemann integral to compute the definite integral, ,     See lecture.   "
},
{
  "id": "subsec-defint-riemann-11",
  "level": "2",
  "url": "sec-defint.html#subsec-defint-riemann-11",
  "type": "Example",
  "number": "6.3.8",
  "title": "",
  "body": "  Use the Riemann integral to compute the definite integral ,     See lecture.   "
},
{
  "id": "sec-FTC",
  "level": "1",
  "url": "sec-FTC.html",
  "type": "Section",
  "number": "6.4",
  "title": "The Fundamental Theorem of Calculus",
  "body": " We have now seen two concepts introduced under the heading of integration, namely    The anti-derivative . Given a function an anti-derivative\/indefinite integral for is a function satisfying We wrote for the (set of) anti-derivatives of , where is an arbitray real constant.    The definite integral , meaning the signed area between the graph of the function and the axis. Formally, we defined thiese and evaluated some initial examples using the concept of Riemannian integration , approximating the area with a series of rectangles and taking the limit of this construction as the number of rectangles tended to infinity and their widths tended to zero.     At first sight, these two concepts seem unrelated (beyond going under the same name of integration!). However they are intimately connected as described in the .  The Fundamental Theorem of Calculus   The Fundamental Theorem of Calculus      Consider a function and the definite integral where , the definite integral being defined via Riemannian integration. Then this function is an anti-derivative of , i.e.     Let be a function with anti-derivative , then the definite integral of can be evaluated by the formula        The Fundamental Theorem of Calculus (FTC) comes in two parts as shown. Part 2 is the one that we will typically use as a technique for evaluating definite integrals in future, i.e. obtain an anti-derivative for and evaluate it at the end-points of the interval of integration and compute the difference to obtain the definite integral.  To justify the theorem we shall give an argument for the result in Part 2, that makes use of the linear approximation with error formulation of the derivative that we discussed in .   See notes within the lecture.   "
},
{
  "id": "thm-FTC",
  "level": "2",
  "url": "sec-FTC.html#thm-FTC",
  "type": "Theorem",
  "number": "6.4.1",
  "title": "The Fundamental Theorem of Calculus.",
  "body": " The Fundamental Theorem of Calculus      Consider a function and the definite integral where , the definite integral being defined via Riemannian integration. Then this function is an anti-derivative of , i.e.     Let be a function with anti-derivative , then the definite integral of can be evaluated by the formula       "
},
{
  "id": "sec-FTC-7",
  "level": "2",
  "url": "sec-FTC.html#sec-FTC-7",
  "type": "Proof",
  "number": "6.4.1",
  "title": "",
  "body": " See notes within the lecture.  "
},
{
  "id": "sec-tech-antid",
  "level": "1",
  "url": "sec-tech-antid.html",
  "type": "Section",
  "number": "6.5",
  "title": "Techniques of anti-differentation",
  "body": " Techniques of anti-differentation  See Chapter 6 of the APEX Calculus textbook.  "
},
{
  "id": "backmatter-2",
  "level": "1",
  "url": "backmatter-2.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
