// Tree visualizer: draw BST using D3 tree layout
(function(){
  const d3root = window.d3;
  if(!d3root) return;
  const sample = [6,4,8,3,5,7,9];
  function buildBST(arr){
    const root = {val:arr[0], left:null, right:null};
    for(let i=1;i<arr.length;i++){
      let node=root, val=arr[i];
      while(true){
        if(val<node.val){ if(node.left) node=node.left; else { node.left={val,left:null,right:null}; break; } }
        else { if(node.right) node=node.right; else { node.right={val,left:null,right:null}; break; } }
      }
    }
    return root;
  }
  function draw(rootData){
    const container = d3root.select('#tree-canvas');
    container.selectAll('*').remove();
    const w = container.node().clientWidth || 420;
    const h = container.node().clientHeight || 260;
    const svg = container.append('svg').attr('width',w).attr('height',h);
    const root = d3root.hierarchy(rootData, d=> (d.left||d.right) ? [d.left,d.right].filter(Boolean) : null);
    const treeLayout = d3root.tree().size([w-40, h-60]);
    treeLayout(root);
    const links = svg.append('g').selectAll('line').data(root.links()).join('line').attr('x1',d=>d.source.x+20).attr('y1',d=>d.source.y+20).attr('x2',d=>d.target.x+20).attr('y2',d=>d.target.y+20).attr('stroke','#cbd5e1');
    const nodes = svg.append('g').selectAll('g').data(root.descendants()).join('g').attr('transform', d=>'translate('+(d.x+20)+','+(d.y+20)+')');
    nodes.append('circle').attr('r',18).attr('fill','#6c5ce7');
    nodes.append('text').attr('text-anchor','middle').attr('dy',5).attr('fill','#fff').text(d=>d.data.val);
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    document.getElementById('build-bst').addEventListener('click', ()=>{
      const root = buildBST(sample);
      draw(root);
    });
    document.getElementById('traverse-tree').addEventListener('click', ()=>{
      // build then animate inorder
      const root = buildBST(sample);
      draw(root);
      const order=[];
      (function inorder(n){ if(!n) return; inorder(n.left); order.push(n.val); inorder(n.right); })(root);
      const nodes = d3root.select('#tree-canvas svg g').selectAll('g');
      order.forEach((val,i)=>{
        setTimeout(()=>{
          nodes.filter(d=>d.data.val===val).select('circle').transition().duration(400).attr('fill','#ffb86b');
        }, i*600);
      });
    });
  });
})();